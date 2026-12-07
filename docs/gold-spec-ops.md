# Gold Spec Ops map feed

After deployment, the Server 125 gold-only map is available at `?server=125&layers=gold`. The map and Discord bot can read the same relative URL, `data/servers/125/gold-spec-ops.json`. Substitute the selected registered server ID in both URLs. Players are enabled by default. The other layer values are `players,gold` and `none`.

Schema 1 uses a string `server`, a source observation timestamp `scanned_at_utc`, a `coverage` value and a `missions` array. Each published mission has only `rarity: "gold"` and nonnegative integer `x` and `y`. Deduplicate by server, X and Y. Reject invalid or mixed feeds. Display the timestamp with the site's freshness label.

Use `partial` for limited observations. Use `complete` only when the source verifies coverage. An unavailable source uses `coverage: "unavailable"`, a null timestamp and an empty array. Treat a missing feed the same way. Neither case supports a count of zero observed missions. A historical sighting does not establish current availability.
