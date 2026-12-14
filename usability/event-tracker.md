# Usability Study: Event Tracker

Three participants (P1 Arvind, P2 Isha, P3 Sachika) did four tasks: find severe earthquakes in Japan in a date range, log a wildfire starting logged out, edit that event, and use the Event Summary to find the most common type and busiest month in North America.

## Issues and Changes

**Issue 1 (Must):** P2 and P3 read "Busiest month" on the Event Summary as the busiest month for the most common type, not for all events. Task 4 had the lowest scores (4/5 and 3/5).

- **Change:** Each highlight says which events it counts, e.g. "Busiest month: Sep, Flood events" or "All event types." The month chart title says the same, e.g. "Events by month of the year (all event types)."

**Issue 2 (Should):** P3 had to guess that the event cards were clickable, and P1 suggested making the detail and edit page easier to reach.

- **Change:** The whole card opens the event, not just the title. Cards get a green border on hover, end with "View details →", and show a focus outline around the whole card for keyboard users.

**Issue 3 (Should):** P2 opened an event, clicked "Back to events," and lost their filters.

- **Change:** The back link and deleting an event both return to the list with the same filters the user came from.

**Issue 4 (Should):** P1 wasn't sure which severity to pick.

- **Change:** A hint under the Severity field explains the chosen level, e.g. "4 - Severe: Widespread damage or injuries." It is linked to the field so screen readers read it too.

**Issue 5 (Should):** P2 didn't realize most fields were required.

- **Change:** Required fields have a red * after the label, the form starts with "Fields marked * are required," and Description is labeled "(optional)."

**Issue 6 (Could):** Participants weren't sure what to write in the description.

- **Change:** The placeholder gives a full example: "Strong winds pushed the fire across Route 9 overnight. About 200 homes were evacuated and no injuries were reported."

**Issue 7 (Could):** P2 wanted a simple way to find the events they logged.

- **Change:** Logged-in users get an "Only my events" checkbox in the filters. The server only applies it to the logged-in user's own events.

## Not changed

- P1 took a moment to find the date filters. P2 and P3 used them without trouble, so we treated it as a one-off slip and kept the "From" and "To" labels.
- P3 suggested a search bar for the filter lists. The lists are short (5 types, 8 regions), and the Location search already covers free-text search, so we kept the dropdowns.

## Additional changes for the final project

- Type and severity badges and the chart bars are square to match the rest of the design.
- Dates and counts use Roboto Mono, like the rest of the app.
- Filter and form fields are all the same height, so the rows line up.
- The home page describes the Events and Event Summary sections.
