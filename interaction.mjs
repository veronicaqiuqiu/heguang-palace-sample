// A standalone illustration, not copied from the game.
export function createInteraction({ enter = 2, leave = 2.3, cooldown = 1200 } = {}) {
  if (![enter, leave, cooldown].every(Number.isFinite) || enter < 0 || leave < enter || cooldown < 0) {
    throw new RangeError('Expected 0 ≤ enter ≤ leave and cooldown ≥ 0.');
  }
  let nearby = false;
  let readyAt = -Infinity;

  return {
    update(distance) {
      nearby = Number.isFinite(distance) && distance >= 0 && distance <= (nearby ? leave : enter);
      return nearby;
    },
    activate(now) {
      if (!nearby || !Number.isFinite(now) || now < readyAt) return false;
      readyAt = now + cooldown;
      return true;
    },
  };
}
