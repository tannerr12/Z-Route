# Z-Route Discord bot
## User guide & command reference
Edition 1.2 | December 4, 2026 | Public documentation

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
> /targets random:true pool:100
- With no options, the bot shows the five highest observed-power players who pass the Server 125 outside-top-15 qualification and have usable published records.
- Random mode samples five distinct results from the highest-power eligible players. The default pool is 25; pool:100 widens it to as many as 100. Eligibility is applied first.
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
- Something looks off? Use /report-issue to describe the command, what you expected, and what happened. See the private report example on the final page.

### How this guide is maintained
The editable source and the PDF are published together at a stable location. When a feature changes, update the command reference and dated edition only after testing the deployed behavior. Verify examples, rendering, and the public download before linking the revision. Do not publish bot tokens, private channels' messages, personal information, or internal deployment details.

~ Z-Route public site|https://tannerr12.github.io/Z-Route/

[[PAGE]]
# Command reference I
## Start here, ask questions, and find players
! OUTPUT EXAMPLES: These are short illustrative excerpts, not live results or guaranteed wording. Values and available sections depend on the published data.

### /help
Arguments: none.
> Input: /help
> Output: Z-Route quick start • Player lookup • Ask and follow up • Weekly data
Look for “Only you can see this.” Use this if you're not sure what field to fill out.

### /ask
- question (required, text): A plain-language game question. Give the subject, metric, and filters when you know them.
- server (optional, dropdown): A published server used for roster queries and server-wide base upgrades. Most roster queries default to 125.
> Input: /ask question:Who ranks first and second by power? server:125
> Output: Server 125 • #1 Badnews · 166,161,336 power
> Output continued: #2 GAMZE · 144,779,985 power • Published roster
> Follow-up input: /ask question:What about by kills?
> Example output: Server 125 • Top 2 by kills • #1 … • #2 …
Example clarification: “Which server and metric?” Reply with a full prompt if the next message could be ambiguous.

### /player
- server (optional, dropdown): Choose a server before typing to narrow suggestions. Omit to search available servers.
- name (optional in the command picker, text): Type at least 2 characters or enter a player ID. Select the exact autocomplete result to open a player card.
> Input: /player server:125 name:GolferGirl124
> Output: GolferGirl124 • Server 125 • X 506 / Y 435
> Output continued: Last seen … • Copy coordinates • Attack History
If you omit the name, use the resulting picker or guidance instead of expecting a specific player. The card's controls depend on the available data.

### /scan-health
- server (optional, text): Enter an exact game server ID; omit to see all published servers.
> Input: /scan-health server:125
> Output: S125 • Recent • 11,532 observed bases
> Output continued: Power 11,532/11,532 • Kills 11,143/11,532

[[PAGE]]
# Command reference II
## Targets, weekly recaps, and scores
! The examples on this page are shortened. A live recap can have more pages, different ranking values, or incomplete coverage.

### /targets
- random (optional, true/false; default false): Pick five different eligible players at random rather than the highest five in order.
- pool (optional, integer 5 through 100): With random:true, take the candidates from the highest-power eligible players up to this limit. If omitted, random mode uses 25. If there are fewer eligible players, the reported pool will be smaller.
> Input: /targets
> Output: Server 125 • Top 5 eligible by observed power
> Sample row: #1 ExamplePlayer • 67,551,813 power • X 506 / Y 435
> Input: /targets random:true pool:100
> Output: Random selection from the highest 100 eligible by observed power.
Both modes filter the top 15 guilds out first. For older installations without a pool option, use random:true and check the shown pool size.

### /recap
- week (optional, text): Omit for last completed game week. Use current for week to date or a Monday date in YYYY-MM-DD format for a specific past week.
- page (optional, integer at least 1): Open a particular report page. Default 1. Next and Previous browse the existing private reply.
> Input: /recap week:2026-11-23 page:1
> Output: D3AD weekly recap • Nov 23–29 • Page 1 of …
> Output continued: Top donors • Coverage: captured days only
> Input: /recap week:current
> Output: Current week to date • Partial coverage
If a section displays a separate current Chopping Block window, use its own dates, not the recap dates.

### /scores
- view (required, dropdown): Choose Donations or VS.
- guild (required, text): Enter the published guild name or tag, such as D3AD.
- week (optional, text): Enter the Monday start date as YYYY-MM-DD. Default is the latest published week.
> Input: /scores view:Donations guild:D3AD week:2026-11-30
> Output: D3AD • 2,375,750 observed points • 95 players
> Output continued: Latest weekly capture … • Measured and derived coverage

[[PAGE]]
# Command reference III
## Membership, recruitment, and Frenzy

### /alliance
- server (required, text): Enter the game server ID.
- tag (optional, text): Narrow movement to the published alliance tag.
- days (optional, integer 1 through 3650): Look back that many days from the latest observation.
> Input: /alliance server:125 tag:D3AD days:7
> Example output: Server 125 • D3AD • Last 7 observed days
> Output continued: Matched joins and leaves • Dated movement rows

### /recruitment
- server (required, text): Enter the game server ID.
- days (optional, dropdown): Choose 1, 3, 7, or 14 days for the observed activity window.
> Input: /recruitment server:125 days:7
> Example output: Server 125 • Published recruitment activity • 7-day window
> Output continued: Activity counts and link to the recruitment view

### /frenzy
- date (optional, text): UTC event date, YYYY-MM-DD. Omit to use the latest published event day.
- server (optional, text): Restrict to one game server ID.
- guild (optional, text): Restrict to a published guild tag.
> Input: /frenzy server:125 guild:D3AD
> Example output: Expedition Frenzy • Latest observed event date
> Output continued: D3AD player leaderboard • Recorded points • Source
If the date has no published events, the bot may report unavailable. It does not infer the event didn't run.

### /frenzy-guilds
- server (optional, text): Restrict to one game server ID.
- search (optional, text): Search by guild tag, guild name, or player name.
- snapshot (optional, text): Use a published snapshot ID, or leave blank for the latest available.
> Input: /frenzy-guilds server:125 search:D3AD
> Example output: Frenzy guild rankings • S125 • D3AD
> Output continued: Captured snapshot timestamp • Observed guild points

[[PAGE]]
# Command reference IV
## Dashboards, options, and useful output labels

### /views
- dashboard (optional, dropdown): Opens a named dashboard result. Omit for a guide to available commands and views.
> Input: /views dashboard:Chopping Block
> Example output: Chopping Block • Open the published dashboard
Dropdown choices: World Map, Recruitment, Player Activity, Base Upgrades, Alliance History, Season 1 Guide, VS Analytics, Expedition Frenzy, Frenzy Guilds, Donations, Performance Review, Chopping Block, Scan Health, NAP & Contacts, Tools Hub, and Equipment.

### Read output labels the right way
- “Last seen” or “observed”: When the underlying record was captured, not where someone is right now.
- “Current week” or “week to date”: An in-progress period, not a completed weekly total.
- “Measured” or “raw daily”: Capture rows recorded directly. “Derived” rows are calculated from published snapshots. Keep the two separate when comparing sources.
- “Unavailable” or “partial”: The requested section or a reliable input is missing. Do not record it as zero.
- “Current Chopping Block”: The dashboard's default rolling review, displayed with its own dates even in an older recap.
- “Only you can see this”: Discord’s private-reply indicator. The guide post itself can be visible to the channel.

### A full example workflow
1. Use /recap for the last completed week and check its coverage.
2. Switch pages to see the weekly score and membership sections.
3. Use /player to inspect a highlighted player and verify the latest timestamp.
4. Ask /ask to explain what a finding means. Supply the server, week, and metric if it asks for more context.
5. Open the linked dashboard for finer filters and source detail.
~ Z-Route dashboard|https://tannerr12.github.io/Z-Route/

[[PAGE]]
# Report a problem
## Send feedback privately to the maintainer

### /report-issue
Arguments: none. Choose /report-issue under Z-Route. Discord opens the form "Private report to the maintainer" for you. Fill in all three fields and select Submit to send the report for review. Choose Cancel to close the form without sending it.

### What to enter
- Which slash command? Enter the command name, such as /recap (up to 32 characters).
- What did you expect? Describe the result you expected (up to 600 characters).
- What happened instead? Describe what you actually saw (up to 600 characters).

### Fictional example
> Input: /report-issue
> Which slash command? /recap
> What did you expect? After I selected Next on page 1, I expected to see page 2 for the same week.
> What happened instead? The page number still showed 1 and the same rows appeared.
> Private confirmation: Your report is saved for private maintainer review.

The maintainer receives the report for later review. Other channel members do not see it. Leave out passwords, tokens, personal information and private chat.
