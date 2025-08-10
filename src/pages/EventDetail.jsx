import React, { useEffect, useState } from "react";
import { getEventById } from "../api";
import { useParams } from "react-router-dom";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(()=>{
    (async ()=>{
      try {
        const data = await getEventById(id);
        setEvent(data);
      } catch(err) {
        console.error(err);
        alert("Failed to load event");
      }
    })();
  },[id]);

  if (!event) return <div className="card small">Loading event…</div>;

  // two simple templates
  if (event.template === "modern") {
    return (
      <div className="card">
        <img className="event-banner" src={event.bannerUrl} alt={event.title} />
        <h1>{event.title}</h1>
        <div className="small">{event.date} • {event.organizerName}</div>
        <div style={{display:"flex",gap:16,marginTop:12}}>
          <div style={{flex:2}}>
            <h3>About</h3>
            <p>{event.description}</p>
          </div>
          <div style={{flex:1}}>
            <h3>Details</h3>
            <p className="small">Template: {event.template}</p>
            <p className="small">Created: {new Date(event.createdAt).toLocaleString()}</p>
          </div>
        </div>
      </div>
    );
  }

  // classic
  return (
    <div>
      <img className="event-banner" src={event.bannerUrl} alt={event.title} />
      <div className="card">
        <h1>{event.title}</h1>
        <div className="small">{event.date} • {event.organizerName}</div>
        <h3 style={{marginTop:12}}>About</h3>
        <p>{event.description}</p>
      </div>
    </div>
  );
}
