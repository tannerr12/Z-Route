# Gold Spec Ops map feed

After deployment, the Server 125 gold-only map is available at `?server=125&layers=gold`. The map and Discord bot can read the same relative URL, `data/servers/125/gold-spec-ops.json`. Substitute the selected registered server ID in both URLs. Players are enabled by default. The other layer values are `players,gold` and `none`.

Schema 1 uses a string `server`, a source observation timestamp `scanned_at_utc`, a `coverage` value and a `missions` array. Each published mission has only `rarity: "gold"` and nonnegative integer `x` and `y`. Deduplicate by server, X and Y. Reject invalid or mixed feeds. Display the timestamp with the site's freshness label.

Use `partial` for limited observations. Use `complete` only when the source verifies coverage. An unavailable source uses `coverage: "unavailable"`, a null timestamp and an empty array. Treat a missing feed the same way. Neither case supports a count of zero observed missions. A historical sighting does not establish current availability.

Discord draft #95 consumes a normalized snapshot. After validating schema, server, timestamp, coverage, rarity and coordinates, map `scanned_at_utc` to `capturedAt` and deduplicated missions to `points` containing X/Y only. The draft supports integer coordinates from 0 through 1000 inclusive and rejects future observations. For unavailable or invalid feeds, supply no snapshot. Preserve the source coverage in user-facing output. Both clients should use the same verified feed before release.

Schema 2 represents a partial snapshot collected during a window. It replaces `scanned_at_utc` with `scan_started_at_utc` and `scan_finished_at_utc`, both UTC. The recorded window starts when the mission scan is launched and ends when its map pipeline records completion, at one-second precision. Each coordinate was observed within the window. Individual observation times and current availability are unknown. Clients must label both bounds and use the window end only to describe the age of the snapshot. A client that only understands schema 1 must treat schema 2 as unavailable. A bot adapter must retain both bounds rather than mapping either to an exact `capturedAt`.
