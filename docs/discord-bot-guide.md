# Z-Route Discord bot
## User guide & command reference
Edition 1.0 | December 3, 2026 | Public documentation

! START HERE: In an enabled Discord channel, type /help and select the Z-Route app. The reply is private to you. Follow with /ask, /player, or /recap depending on what you want.

### Pick a command
- /ask: Ask a question in plain language or follow up on a bot reply.
- /player: Find a player by name or ID, then view their last-known map and activity.
- /recap: Review a completed game week, see this week so far, or select an older week.
- /scores: Look at observed Donations or Versus scores for one guild.
- /targets: Find five in-game player records outside the top 15 Server 125 guilds.
- /scan-health: Find out when a server was last scanned and how much was captured.
- /views: Browse the dashboards and supporting sources.

### Your first minute
1. Type / and select a command under Z-Route. These examples use field:value notation. In Discord, click each named field and enter the value in the field; don't paste the whole example into a single field.
2. Try /ask with question: Who ranks first and second by power on server 125?
3. In the same channel, run /ask again with question: What about by kills?
4. Open the source link if you need to confirm the underlying numbers or filter them differently.

### What to expect
- Z-Route answers from published game records. Coordinates are last known, not live. Rankings depend on recorded data and stated filters.
- A reply marked “Only you can see this” is ephemeral. A screenshot or copy that you share is no longer private.
- A public guide does not grant access to the Discord application. An administrator must enable it in the intended channel.
- The bot is read-only for game data. It never attacks, moves your base, changes your roster, or runs scans.

! Read a reply in this order: server and date range, coverage or freshness, then the actual result.

[[PAGE]]
# Ask & follow up
## Get the result you meant, not a different ranking

### Write the first question like this
- State the player or guild, the metric, and any filter. For most roster questions /ask defaults to server 125, but name the server when it matters.
> /ask question: Who ranks first and second by power on server 125?
> /ask question: Show the 10 highest-power players on server 125 outside the top 15 guilds.
> /ask question: How do crystals and Immune Protein work together in Season 1?

### Change one thing in a follow-up
Run /ask again in the same channel and change only the metric or detail you intended:
> /ask question: What about by kills?
In the second example above, this should retain server 125, the top-15 guild exclusion, and the 10-player limit. If the reply switches scope or asks about a different ranking, restate the filters in a full question.

### Supply context when the bot asks
If you ask “Who should we recruit?” the answer depends on what counts as a good recruit. If the bot asks what to prioritize, give it the server, guild restriction, timeframe, or metric:
> /ask question: On server 125, show the top 10 players by power outside the top 15 guilds.
You can also say what a ranking cannot measure: “Explain why this isn't necessarily a list of the best recruits.” Power by itself does not prove activity, willingness to join, or role fit.

### If /ask gets it wrong
- Specify a single server and a named player or guild. For common names use /player and select the exact result.
- If a follow-up loses context, restate the subject and metric. Do not assume the bot carries context between channels, users, or old sessions.
- If it says data are missing, open the source and check the capture date. No record is not proof that an event never happened.
- If Discord says the interaction failed, retry once. If it repeats, share the command wording and approximate time with an authorized officer. Never share tokens or passwords.

[[PAGE]]
# Players, maps & targets
## Use the last observed location, not an assumed live position

### Find a player
1. Start /player. Select the server first to narrow suggestions, or omit server to search published servers.
2. Type at least two characters of the player name, or enter a player ID. Pick the exact suggestion when several names match.
3. Check the server, last-seen timestamp and X/Y. Use Copy coordinates if displayed. A preview is a reference on the 1,000-by-1,000 game grid; 500,500 is the center.
4. Open Player History, Base Upgrades, Join/Leave or Attack History when offered. Use Next/Previous to move through records and Back to return to the player card.
> /player server:125 name:GolferGirl124

### Find eligible in-game player records
> /targets
> /targets random:true
- With no options, the bot shows the five highest observed-power players who pass the Server 125 outside-top-15 qualification and have usable published records.
- In this edition, random:true samples five distinct results from the top 25 eligible players. Eligibility is applied first; it is not a random sample of the full server.
- Check the timestamp and coordinates before using them in-game. A player may have moved or changed guild since publication. The output is not authorization to attack or a claim about current shield status.
- The command does not scan the game or take any in-game action. If rank or location cannot be verified, treat the result as unavailable rather than filling in the gap.

### Check freshness first
> /scan-health server:125
Read the timestamp and recorded coverage. A recent scan can still have missing kill or power figures. A missing capture is not the same as zero activity.
~ Z-Route Activity|https://tannerr12.github.io/Z-Route/activity.html
~ Scan health dashboard|https://tannerr12.github.io/Z-Route/scan-health.html

[[PAGE]]
# Weekly recap & scores
## Read the selected period and the data coverage separately

### Open a recap
> /recap
> /recap week:current
> /recap week:2026-11-23
> /recap week:current page:2
- No options: last completed game week, so a Monday lookup doesn't default to the newly started week.
- current: week to date. Treat totals as partial until all covered days are available.
- A historical Monday: opens that published week where records exist. Always use the exact displayed date range and reset basis.
- Use Previous and Next below the reply. They stay on the selected week. If buttons expire, rerun the same /recap and optionally choose a page.

### What to look for
- Two separate leaderboards: top 15 donors and top 15 Versus scorers. Compare like-for-like coverage before comparing totals.
- Membership changes, base upgrades, and notable power changes use published observations. Missing records or incomparable snapshots are identified rather than treated as inactivity.
- Chopping Block is a review of the lowest contribution scores, not a NAP violation list. Check the dates of that section separately. An older recap may show the separately labeled current default review, or explain what historical input is missing. Use the linked dashboard to change its filters.
- Expedition Frenzy is event-based. “Didn't run,” “no published capture,” and an observed score of zero mean different things.

### Look at one scoreboard directly
> /scores view:Donations guild:D3AD week:2026-11-23
> /scores view:VS guild:D3AD
If you omit the week, /scores uses the latest published week, which may be partial. Choose the displayed Donations or VS option from Discord.
~ Chopping Block dashboard|https://tannerr12.github.io/Z-Route/chopping-block.html
~ Versus dashboard|https://tannerr12.github.io/Z-Route/vs.html

[[PAGE]]
# More commands & upkeep
## What to do when data or commands are missing

### More published views
- /alliance server:125 tag:D3AD days:7: Inspect observed alliance movement for a guild and date window.
- /recruitment server:125 days:7: Inspect published recruitment activity counts. A listed player is not necessarily available or interested.
- /frenzy server:125 guild:D3AD: Show captured player scores on a published event day. Add date in YYYY-MM-DD format when known.
- /frenzy-guilds server:125: Rank guilds across the latest published capture. Use search to narrow by name or tag, or snapshot for a published snapshot ID.
- /views: Find the available Discord commands and published dashboards. Choose dashboard to focus on one view.

### Quick troubleshooting
- Command missing: make sure you selected the Z-Route app, are in the enabled channel, and can see the app's commands. Ask an officer before changing any permissions.
- Wrong person: choose the server first, then use the exact name or ID from autocomplete.
- Report looks empty: check the date range, then /scan-health and the source link. An unavailable section doesn't mean there was no activity.
- Buttons expired: rerun the command with the same options. Use only the buttons attached to your own reply.
- Something looks off: share command and arguments, the expected result, the time, and the source link. Remove private information from screenshots.

### How this guide is maintained
The editable source and the PDF are published together at a stable location. When a feature changes, update the command reference and dated edition only after testing the deployed behavior. Verify examples, rendering, and the public download before linking the revision. Do not publish bot tokens, private channels' messages, personal information, or internal deployment details.

~ Z-Route public site|https://tannerr12.github.io/Z-Route/
