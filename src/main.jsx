import React from 'react';
import { createRoot } from 'react-dom/client';
import timetable from './data/timetable.json';

function App() {
  return (
    <main>
      <h1>RailSeat</h1>
      <p>Train journey planner assessment</p>
      <p>The supplied timetable contains {timetable.routes.length} routes.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
