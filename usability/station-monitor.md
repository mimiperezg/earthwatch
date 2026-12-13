# Usability Study: Station Monitor

## Issues and Changes

**Issue 1 (Must):** The dashboard's "past week" counted back from the newest reading in the database, not from today. One new reading pushed all seeded stations out of view.

- **Change:** The dashboard now counts the past week or month back from today (`getOutOfRangeStations` in `db/stationsDB.js`).

**Issue 2 (Should):** All three participants looked through the Stations page before finding the Station Dashboard.

- **Change:** The Stations page has a line under the title that links to the Station Dashboard.

**Issue 3 (Should):** All three participants noticed the latest reading was not recent.

- **Change:** The station page shows a "Last reading" fact with the date and how long ago, e.g. "Dec 9, 2026 (4 days ago)."

**Issue 4 (Should):** Two participants entered "air quality station" as the station name instead of the location.

- **Change:** Added placeholder hints to the station and reading forms, e.g. Name: "e.g. Boston Charles Station." Labels stay visible above each field.

**Issue 5 (Should):** Several stations were named "Boston Monitoring Station," and P2 and P3 couldn't tell them apart.

- **Change:** The seed script names stations by city and area, e.g. "Boston Downtown Station," so no two stations of the same type in the same city share a name. The Stations list is now a table with Location and Type.

**Issue 6 (Could):** The dashboard mixed all station types and couldn't be filtered.

- **Change:** Added a Type dropdown next to Past week and Past month. The backend filters by type before counting.

**Issue 7 (Should):** Participants weren't sure where to find current conditions, and P2 found the home page empty.

- **Change:** The home page groups sections into "Natural events" and "Monitoring stations," each with a brief description.

## Additional issues found during final project testing

**Issue 8:** Opening a station from the dashboard and clicking "Back to Stations" went to the Stations page.

- **Change:** The back link returns to where the user came from and says where it goes (`useLocation()`).

**Issue 9:** The station form had no cancel button. The only way out was the browser's back button.

- **Change:** Added a Cancel button next to the submit button.
