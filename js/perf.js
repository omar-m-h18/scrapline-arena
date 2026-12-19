// Scrapline Arena — match performance tracker.
// Samples one row per simulated frame (no allocations, fixed-size reservoirs),
// records event markers (boss spawn/phase/adds/etc.) so the worst frame can be
// attributed, then produces a compact copy-pasteable report at match end.
// Exposed as window.ScraplinePerf.
(function () {
  'use strict';

  var RESERVOIR = 512;
  var MAX_MARKS = 40;

  var active = false;
  var frames = 0;
  var totalMs = 0;
  var maxMs = 0;
  var frameRes = new Float32Array(RESERVOIR);
  var jsRes = new Float32Array(RESERVOIR);
  var frameResN = 0;
  var jsResN = 0;
  var jsSum = 0;
  var jsMax = 0;
  var submitSum = 0;
  var submitMax = 0;
  var drawSum = 0;
  var drawMax = 0;
  var drawN = 0;
  var triSum = 0;
  var triMax = 0;
  var botsSum = 0;
  var botsMax = 0;
  var stutter33 = 0;
  var stutter50 = 0;
  var stutter100 = 0;
  var scaleChanges = 0;
  var tierChanges = 0;
  var ctx = null;

  // Hitch attribution: the frame right after a mark carries the stall it caused.
  var marks = [];
  var pendingMark = null;
  var lastMarkName = '';
  var lastBots = 0;
  var lastDraw = 0;
  var worstFrame = { ms: 0, mark: '', bots: 0, draws: 0 };
  var ltCount = 0;
  var ltMax = 0;
  var ltResetAt = 0;

  // Long tasks (browser-reported main-thread blocks > 50 ms). Presence/absence
  // separates JS stalls from GPU/compositor stalls in the report.
  try {
    if (typeof PerformanceObserver !== 'undefined') {
      var ltObserver = new PerformanceObserver(function (list) {
        if (!active) return;
        var entries = list.getEntries ? list.getEntries() : [];
        for (var li = 0; li < entries.length; li++) {
          var e = entries[li];
          if (e.startTime < ltResetAt) continue;
          ltCount++;
          if (e.duration > ltMax) ltMax = e.duration;
        }
      });
      ltObserver.observe({ entryTypes: ['longtask'] });
    }
  } catch (eLt) { /* longtask unsupported */ }

  function emptyCtx() {
    return {
      mode: '', variant: '', tierStart: '', tierEnd: '',
      scaleStart: 0, scaleEnd: 0, dpr: 1, w: 0, h: 0,
      gpu: '', cores: 0, mem: 0
    };
  }

  // Standard reservoir sampling: uniform sample of the whole match, O(1) memory.
  function resPush(arr, seen, value) {
    if (seen < RESERVOIR) {
      arr[seen] = value;
      return;
    }
    var j = Math.floor(Math.random() * (seen + 1));
    if (j < RESERVOIR) arr[j] = value;
  }

  function pct(arr, n, p) {
    if (!n) return 0;
    var copy = Array.prototype.slice.call(arr, 0, n);
    copy.sort(function (a, b) { return a - b; });
    var idx = Math.floor(p * (n - 1));
    if (idx < 0) idx = 0;
    if (idx >= n) idx = n - 1;
    return copy[idx];
  }

  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }

  function fmtDur(ms) {
    var s = Math.max(0, ms / 1000);
    var m = Math.floor(s / 60);
    var rem = Math.floor(s - m * 60);
    return m + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function reset(c) {
    frames = 0;
    totalMs = 0;
    maxMs = 0;
    frameResN = 0;
    jsResN = 0;
    jsSum = 0;
    jsMax = 0;
    submitSum = 0;
    submitMax = 0;
    drawSum = 0;
    drawMax = 0;
    drawN = 0;
    triSum = 0;
    triMax = 0;
    botsSum = 0;
    botsMax = 0;
    stutter33 = 0;
    stutter50 = 0;
    stutter100 = 0;
    scaleChanges = 0;
    tierChanges = 0;
    marks.length = 0;
    pendingMark = null;
    lastMarkName = '';
    lastBots = 0;
    lastDraw = 0;
    worstFrame = { ms: 0, mark: '', bots: 0, draws: 0 };
    ltCount = 0;
    ltMax = 0;
    try { ltResetAt = performance.now(); } catch (eLtR) { ltResetAt = 0; }
    ctx = emptyCtx();
    c = c || {};
    ctx.mode = c.mode || '';
    ctx.variant = c.variant || '';
    ctx.tierStart = c.tier || '';
    ctx.tierEnd = c.tier || '';
    ctx.scaleStart = c.scale || 0;
    ctx.scaleEnd = c.scale || 0;
    ctx.dpr = c.dpr || (window.devicePixelRatio || 1);
    ctx.w = c.w || (window.innerWidth || 0);
    ctx.h = c.h || (window.innerHeight || 0);
    ctx.gpu = c.gpu || '';
    ctx.cores = (window.navigator && window.navigator.hardwareConcurrency) || 0;
    ctx.mem = (window.navigator && window.navigator.deviceMemory) || 0;
    active = true;
  }

  function pushMark(m) {
    marks.push(m);
    if (marks.length > MAX_MARKS) marks.shift();
  }

  // Called right before the expensive work of a spawn/phase/kill happens.
  // The next sampled frame is attributed to this mark.
  function mark(name) {
    if (!active || !ctx) return;
    if (pendingMark) {
      pendingMark.nextFrameMs = 0;
      pushMark(pendingMark);
    }
    pendingMark = {
      name: String(name || 'event').slice(0, 16),
      frame: frames,
      atMs: totalMs,
      nextFrameMs: 0,
      bots: lastBots,
      draws: lastDraw
    };
  }

  function sample(dtMs, jsMs, submitMs, drawCalls, triangles, bots, tier, scale) {
    if (!active || !ctx) return;
    if (!(dtMs > 0)) return;
    if (dtMs > 1000) dtMs = 1000;
    resPush(frameRes, frames, dtMs);
    resPush(jsRes, frames, jsMs);
    frames++;
    totalMs += dtMs;
    if (dtMs > maxMs) maxMs = dtMs;
    jsSum += jsMs;
    if (jsMs > jsMax) jsMax = jsMs;
    submitSum += submitMs;
    if (submitMs > submitMax) submitMax = submitMs;
    if (drawCalls > 0) {
      drawSum += drawCalls;
      if (drawCalls > drawMax) drawMax = drawCalls;
      drawN++;
      triSum += triangles;
      if (triangles > triMax) triMax = triangles;
    }
    botsSum += bots;
    if (bots > botsMax) botsMax = bots;
    if (dtMs > 33.34) stutter33++;
    if (dtMs > 50) stutter50++;
    if (dtMs > 100) stutter100++;
    if (tier) ctx.tierEnd = tier;
    if (scale) ctx.scaleEnd = scale;

    var frameMark = '';
    if (pendingMark) {
      pendingMark.nextFrameMs = dtMs;
      pendingMark.bots = bots;
      pendingMark.draws = drawCalls || lastDraw;
      pushMark(pendingMark);
      frameMark = pendingMark.name;
      lastMarkName = pendingMark.name;
      pendingMark = null;
    }
    // Only a frame that directly follows a mark is attributed to it. An
    // unrelated spike must not inherit the last event's name.
    if (dtMs > worstFrame.ms) {
      worstFrame = {
        ms: dtMs,
        mark: frameMark || 'unmarked',
        bots: bots,
        draws: drawCalls || lastDraw
      };
    }
    lastBots = bots;
    if (drawCalls > 0) lastDraw = drawCalls;
    frameResN = Math.min(frames, RESERVOIR);
    jsResN = Math.min(frames, RESERVOIR);
  }

  function noteScaleChange(scale) {
    if (!ctx) return;
    scaleChanges++;
    if (scale) ctx.scaleEnd = scale;
  }

  function noteTierChange(tier) {
    if (!ctx) return;
    tierChanges++;
    if (tier) ctx.tierEnd = tier;
  }

  // Top marks by the frame they caused (deduped by name).
  function topMarks(n) {
    var worstByName = {};
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (!(m.nextFrameMs > 0)) continue;
      if (!worstByName[m.name] || m.nextFrameMs > worstByName[m.name].nextFrameMs) worstByName[m.name] = m;
    }
    var arr = [];
    for (var k in worstByName) if (Object.prototype.hasOwnProperty.call(worstByName, k)) arr.push(worstByName[k]);
    arr.sort(function (a, b) { return b.nextFrameMs - a.nextFrameMs; });
    var parts = [];
    for (var j = 0; j < arr.length && j < n; j++) parts.push(arr[j].name + ' ' + Math.round(arr[j].nextFrameMs));
    return parts.join(' · ');
  }

  function format() {
    if (!ctx || frames === 0) return 'SCRAPLINE PERF v1\nno samples yet';
    var avgFrame = totalMs / frames;
    var p50 = pct(frameRes, frameResN, 0.5);
    var p95 = pct(frameRes, frameResN, 0.95);
    var p99 = pct(frameRes, frameResN, 0.99);
    var fpsAvg = avgFrame > 0 ? 1000 / avgFrame : 0;
    var fpsP50 = p50 > 0 ? 1000 / p50 : 0;
    var fpsP05 = p95 > 0 ? 1000 / p95 : 0;
    var jsAvg = jsSum / frames;
    var jsP95 = pct(jsRes, jsResN, 0.95);
    var subAvg = submitSum / frames;
    var drawAvg = drawN ? drawSum / drawN : 0;
    var triAvg = drawN ? triSum / drawN : 0;
    var botsAvg = botsSum / frames;
    var s33 = Math.round(100 * stutter33 / frames);
    var s50 = Math.round(100 * stutter50 / frames);
    var s100 = Math.round(100 * stutter100 / frames);
    var top = topMarks(3);
    var hitch = 'worst ' + f1(worstFrame.ms) + 'ms @' + worstFrame.mark +
      (worstFrame.bots ? ' (bots' + worstFrame.bots : '') +
      (worstFrame.draws ? (worstFrame.bots ? ' draw' : ' (draw') + worstFrame.draws + ')' : (worstFrame.bots ? ')' : ''));
    if (top) hitch += ' | marks ' + top;
    var lines = [
      'SCRAPLINE PERF v1',
      ctx.mode + '/' + ctx.variant + ' | ' + ctx.tierStart + ' ' + f1(ctx.scaleStart) + 'x->' + f1(ctx.scaleEnd) + 'x | dpr' + ctx.dpr + ' ' + ctx.w + 'x' + ctx.h,
      'gpu ' + (ctx.gpu || 'unknown') + ' | cores' + ctx.cores + ' mem' + ctx.mem,
      'match ' + fmtDur(totalMs) + ' | ' + frames + ' frames | bots avg' + f1(botsAvg) + ' max' + botsMax,
      'frame  avg' + f1(avgFrame) + ' p50 ' + f1(p50) + ' p95 ' + f1(p95) + ' p99 ' + f1(p99) + ' max' + f1(maxMs),
      'fps    avg' + f1(fpsAvg) + ' p50 ' + f1(fpsP50) + ' p05 ' + f1(fpsP05),
      'js     avg' + f1(jsAvg) + ' p95 ' + f1(jsP95) + ' max' + f1(jsMax),
      'submit avg' + f1(subAvg) + ' max' + f1(submitMax) + ' | draw avg' + f1(drawAvg) + ' max' + drawMax + ' | tri ' + f1(triAvg / 1000) + 'k',
      'stutter >33ms ' + s33 + '% >50ms ' + s50 + '% >100ms ' + s100 + '%',
      hitch,
      'changes scale' + scaleChanges + ' tier' + tierChanges + ' | longtask ' + ltCount + ' max' + Math.round(ltMax) + 'ms'
    ];
    return lines.join('\n');
  }

  function summary() {
    return {
      frames: frames,
      totalMs: totalMs,
      maxMs: maxMs,
      tier: ctx ? ctx.tierEnd : '',
      scale: ctx ? ctx.scaleEnd : 0,
      scaleChanges: scaleChanges,
      tierChanges: tierChanges,
      worstMs: worstFrame.ms,
      worstMark: worstFrame.mark,
      marks: marks.length,
      longTasks: ltCount,
      longTaskMaxMs: Math.round(ltMax)
    };
  }

  function copy(text) {
    var t = text || format();
    if (window.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function () { return true; }).catch(function () { return legacyCopy(t); });
    }
    return Promise.resolve(legacyCopy(t));
  }

  function legacyCopy(t) {
    try {
      var ta = document.createElement('textarea');
      ta.value = t;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  window.ScraplinePerf = {
    reset: reset,
    sample: sample,
    mark: mark,
    noteScaleChange: noteScaleChange,
    noteTierChange: noteTierChange,
    format: format,
    summary: summary,
    copy: copy
  };
})();
