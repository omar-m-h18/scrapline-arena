# Scrapline Arena Implementation Plan

## Critical Bugs to Fix

1. **Boss unkillable on islands (spire/shatter)** - Boss can fall in void and reset indefinitely
2. **Pistol reload state persisting after restart** - Reload timer doesn't reset on resetGame
3. **Boss never appears on scoreboard** - Boss not included in scoreboard bot order

## Priority Order

1. Fix boss spawn logic (critical gameplay issue)
2. Fix pistol reload state (medium priority)
3. Fix scoreboard boss display (medium priority)
4. Additional polish and bug fixes

## Implementation Steps

### Step 1: Boss Spawn Fix (Critical)
- Modify `bossPointClear` to check for valid landing surface (collider below point)
- Or modify `spawnBoss` to fallback to bot spawn positions on island variants when no valid point found
- Implementation: Add fallback to `botSpawns` array for island variants

### Step 2: Pistol Reload State Fix (Medium)
- Add `reloadTimer = 0;` in `resetGame()` function after `fireCooldown = 0;`
- This ensures pistol reload timer resets properly after restart

### Step 3: Scoreboard Boss Display (Medium)
- Change `sbBotOrder` from hard-coded `[0, 1, 2]` to dynamic generation from `bots` array
- This ensures boss (index 3) is included in scoreboard display

### Step 4: Additional Polish
- Review all movement/grapple state persistence across mode switches
- Verify all state resets in `resetGame()` are complete
- Test edge cases like rapid mode switching and respawn timing

## Technical Notes

- Use `ctx_reduce` liberally to manage context size
- Test changes incrementally with the CDP harness
- Verify fixes with multiple test scenarios (islands, restart, scoreboard)
- Keep changes minimal and focused on specific issues