import React, { useState } from "react";
import { presign, createEvent } from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [description, setDescription] = useState("");
  const [bannerFile, setBannerFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const template = localStorage.getItem("selectedTemplate") || "classic";

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !date || !bannerFile) {
      alert("Please provide title, date and a banner image.");
      return;
    }
    setSubmitting(true);
    try {
      // 1) get presigned url
      const pres = await presign(bannerFile.name, bannerFile.type);
      // 2) upload file to S3
      const uploadRes = await fetch(pres.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": bannerFile.type },
        body: bannerFile
      });
      if (!uploadRes.ok) throw new Error("Upload failed");

      // 3) create event with fileUrl
      const payload = {
        title,
        date,
        organizerName: organizer,
        description,
        bannerUrl: pres.fileUrl,
        template
      };
      const created = await createEvent(payload);
      alert("Created event: " + created.eventId);
      navigate("/events");
    } catch (err) {
      console.error(err);
      alert("Error: " + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2>Create Event — template: {template}</h2>
      <form className="card" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Title</label>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} type="text" />
        </div>
        <div className="form-row">
          <label>Date</label>
          <input value={date} onChange={(e)=>setDate(e.target.value)} type="date" />
        </div>
        <div className="form-row">
          <label>Organizer</label>
          <input value={organizer} onChange={(e)=>setOrganizer(e.target.value)} type="text" />
        </div>
        <div className="form-row">
          <label>Description</label>
          <textarea value={description} onChange={(e)=>setDescription(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Banner Image</label>
          <input type="file" accept="image/*" onChange={(e)=>setBannerFile(e.target.files?.[0]||null)} />
        </div>

        <div style={{display:"flex",gap:8}}>
          <button type="submit" disabled={submitting}>{submitting? "Creating...":"Create Event"}</button>
          <button type="button" className="secondary" onClick={()=>navigate("/events")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
