/* Shared bot and map contract: only gold observations belong in this feed. */
function readGoldMap(feed, server) {
  if (![1, 2].includes(feed?.schema) || feed.server !== server || !Array.isArray(feed.missions)) {
    throw Error('Invalid mission feed');
  }
  if (feed.schema === 1 && feed.coverage === 'unavailable' && feed.scanned_at_utc === null && !feed.missions.length) {
    return {points: [], label: 'No published mission observation'};
  }
  let timing;
  if (feed.schema === 2) {
    const start = ZRouteFreshness.describe(feed.scan_started_at_utc);
    const end = ZRouteFreshness.describe(feed.scan_finished_at_utc);
    if (!start.known || !end.known || start.time > end.time || end.time > Date.now() ||
        feed.coverage !== 'partial' || 'scanned_at_utc' in feed) throw Error('Invalid scan window');
    timing = end.status + ' · observed during scan window ' +
      feed.scan_started_at_utc + ' to ' + feed.scan_finished_at_utc + ' (UTC)';
  } else {
    const time = ZRouteFreshness.describe(feed.scanned_at_utc);
    if (!time.known || time.time > Date.now() || !['partial', 'complete'].includes(feed.coverage)) throw Error('Invalid mission metadata');
    timing = time.status + ' · scanned ' + feed.scanned_at_utc;
  }
  const points = new Map();
  for (const mission of feed.missions) {
    if (mission?.rarity !== 'gold' || ![mission.x, mission.y].every(v => Number.isSafeInteger(v) && v >= 0 && v <= 1000)) {
      throw Error('Invalid gold mission');
    }
    points.set(mission.x + ',' + mission.y, {x: mission.x, y: mission.y});
  }
  return {points: [...points.values()], label: points.size + ' gold locations · ' + feed.coverage +
    ' coverage · ' + timing};
}
