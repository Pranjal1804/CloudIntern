import React, { useEffect, useState } from "react";
import { listEvents } from "../api";
import EventCard from "../components/EventCard";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    (async ()=>{
      try {
        setLoading(true);
        const data = await listEvents();
        setEvents(data || []);
      } catch(err) {
        console.error(err);
        alert("Failed to load events: " + err.message);
      } finally {
        setLoading(false);
      }
    })();
  },[]);

  return (
    <div>
      <h2>Events</h2>
      {loading ? <div className="card small">Loading…</div> :
        <div className="event-grid">
          {events.length ? events.map(ev => <EventCard key={ev.eventId} item={ev} />) :
            <div className="card small">No events yet. Create one.</div>}
        </div>}
    </div>
  );
}
