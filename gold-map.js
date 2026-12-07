/* Shared bot and map contract: only gold observations belong in this feed. */
function readGoldMap(feed, server) {
  if (feed?.schema !== 1 || feed.server !== server || !Array.isArray(feed.missions)) {
    throw Error('Invalid mission feed');
  }
  if (feed.coverage === 'unavailable' && feed.scanned_at_utc === null && !feed.missions.length) {
    return {points: [], label: 'No published mission observation'};
  }
  const time = ZRouteFreshness.describe(feed.scanned_at_utc);
  if (!time.known || time.time > Date.now() || !['partial', 'complete'].includes(feed.coverage)) throw Error('Invalid mission metadata');
  const points = new Map();
  for (const mission of feed.missions) {
    if (mission?.rarity !== 'gold' || ![mission.x, mission.y].every(v => Number.isSafeInteger(v) && v >= 0 && v <= 1000)) {
      throw Error('Invalid gold mission');
    }
    points.set(mission.x + ',' + mission.y, {x: mission.x, y: mission.y});
  }
  return {points: [...points.values()], label: points.size + ' gold locations · ' + feed.coverage +
    ' coverage · ' + time.status + ' · scanned ' + feed.scanned_at_utc};
}
