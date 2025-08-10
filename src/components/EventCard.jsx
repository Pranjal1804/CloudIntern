import React from "react";
import { Link } from "react-router-dom";

export default function EventCard({ item }) {
  return (
    <div className="card event-card">
      {item.bannerUrl && <img src={item.bannerUrl} alt={item.title} />}
      <h3>{item.title}</h3>
      <div className="small">{item.date} • {item.organizerName || "Organizer"}</div>
      <p className="small" style={{marginTop:8}}>{item.description?.slice(0,120)}</p>
      <div style={{marginTop:8}}>
        <Link to={`/events/${item.eventId}`}><button>View</button></Link>
      </div>
    </div>
  );
}
