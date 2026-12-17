(function () {
  function bind() {
    var openBtn = document.getElementById('showChangelogBtn');
    var modal = document.getElementById('changelogModal');
    var closeBtn = document.getElementById('closeChangelogBtn');
    if (!openBtn || !modal) return;

    function open() {
      modal.hidden = false;
    }
    function close() {
      modal.hidden = true;
    }

    openBtn.addEventListener('click', function (e) {
      e.preventDefault();
      open();
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.hidden && (e.key === 'Escape' || e.code === 'Escape')) {
        e.preventDefault();
        close();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
