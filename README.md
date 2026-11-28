# RailSeat · React trainee assessment

Build a train journey planner from the supplied timetable. A passenger should be able to find a train, select seats that remain free for their entire journey and review the selection.

**Suggested time** 5–6 hours for the core exercise.  
**Data** Synthetic timetable for 7–8 December 2026, with 3 routes, 10 train runs, 21 coaches and 369 seats.  
**Scope** A React frontend using the local JSON. The booking review is a simulation.

## Getting started

Use Node.js 20.19+ or 22.12+ (Node 24 also works).

```sh
npm ci
npm run dev
```

- `src/data/timetable.json` is the source of truth. Keep it intact.
- `src/main.jsx` is the starter entry point. You can reorganise the app.
- `ui-reference.png` shows the default journey with two seats already selected for illustration. The running app should start with no seats selected.
- `npm run build` should produce a working production build.

## 1. Search for a journey

1. Initialise the controls from `initialSearch`. Let the user choose a route, service date, origin, destination and party size (1–4). Labels should include station names, with station codes available for disambiguation.
2. Changing the route defaults to that route’s first and last station. Keep the service date and party size.
3. Update results as inputs change. For a same-station or reversed journey, show a validation message and clear the results and selection. You may prevent invalid combinations in the controls if the user can still choose any valid pair.
4. Show runs on the selected route and service date that call at both stations, with the origin before the destination in that run’s ordered `stops`. List them by departure from the selected origin. Display departure, arrival, duration and total available seats for the selected segment. Keep sold-out runs visible with a sold-out label.
5. Display times in Indian Standard Time. The **service date** is the calendar date on which a run starts at its first stop. A passenger can board after midnight on a service listed under the previous day. Indicate any departure or arrival on the next calendar day. Display an empty state when there are no matching services.

## 2. Show coach layouts and calculate availability

1. Open the first listed run by default. When the journey changes, keep the active run and coach if they are still in the results. Otherwise, open the first listed run and its first coach. On a manual run switch, open its first coach.
2. Show coach tabs with the coach identifier, class and available count. Draw each map from its rows and seat blocks. Keep left and right blocks visually separated by an aisle. The data includes 2+2, 1+2 and 3+2 layouts.
3. A reservation covers the legs starting at its `fromStopId` and ending at its `toStopId`. A traveller getting off at a stop frees the seat for someone boarding at that stop. For example, a reservation A → B blocks A → C, while B → C can use the seat.
4. A seat is **out of service** when its operational status says so. Otherwise, it is **occupied** if any `confirmed` or `held` reservation overlaps any leg of the requested journey. **Cancelled** reservations have no effect on availability. A hold remains active for this exercise. A seat is **available** if it can be used for every leg.
5. Use the same rules for service totals, coach counts and the seat map. Count locally selected seats as available in totals, and distinguish them visually as selected on the map. Show a legend with available, selected, occupied and out-of-service states. The map must be usable without relying on colour alone.

## 3. Select seats and review the journey

1. Users can toggle available seats and remove them from the summary. Prevent selection of unavailable seats and cap selections at the party size. At the cap, deselection must still work. Parties may select seats across coaches on the same run.
2. Identify selected seats by run, coach and seat IDs. Seat labels repeat across coaches, and train numbers repeat across dates. Keep the selection while switching coaches. Clear it when switching run, date or route.
3. On an origin or destination change within the same active run, keep seats that are still available and drop only the ones that have become unavailable. If the run drops out of the results or the journey becomes invalid, clear the selection. Show a brief message when a journey change removes a selection.
4. If party size decreases below the number selected, keep the earliest selections up to the new limit. An increase preserves existing selections.
5. Show a live summary with the journey, run and selected coach–seat pairs. Enable **Review journey** only when exactly the required number of seats is selected. The review view can be a panel, page or dialog. Show the service date, journey times, train and seats. Let the user return to the planner with their selection intact. Keep this review in memory.

## Data reference

| Field | Meaning |
|---|---|
| `routes[].stations[]` | Station list in travel order for the route. Codes identify stations. |
| `routes[].serviceDays[].services[]` | Individual runs on a route and operating date. An operating day may contain zero runs. |
| `service.number` / `service.id` | Public train number / run-specific ID. |
| `service.stops[]` | Ordered calling pattern. Each run may skip route stations. Stop IDs belong to that run. Origin arrival and terminus departure are null. Timestamps include the UTC offset. |
| `service.consist.coaches[].layout.rows[].blocks[].seats[]` | Physical seating from coach to row to side of aisle. Coach IDs are local to a run and seat IDs are local to a coach. |
| `seat.position` / `seat.operationalStatus` | Window, middle or aisle position / `inService` or `outOfService`. |
| `seat.reservations[]` | Reservation ranges defined by stop IDs from the enclosing run’s calling pattern. The array can be empty or contain several records. |

## Stretch task · Find seats together

Add a **Find seats together** action that highlights one available group for the party size. A group must occupy consecutive positions in the same row and block of a single coach. It cannot cross an aisle. Search coaches, rows, blocks and seats in dataset order so that the suggestion is deterministic. If a group is found, let the user apply it to replace their selection. If none are found, explain why and preserve manual selection.

## Submission

Submit the React source, a short README note on your availability logic and any known limitations, and two manual checks you ran. Aim for a readable layout on desktop and a usable layout on mobile. Use the reference image as a guide to information hierarchy and interaction. You may choose your own visual style.
