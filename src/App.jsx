import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import TemplateSelect from "./pages/TemplateSelect";
import CreateEvent from "./pages/CreateEvent";
import EventsList from "./pages/EventsList";
import EventDetail from "./pages/EventDetail";

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Choose Template</Link>
        <Link to="/create">Create Event</Link>
        <Link to="/events">Events</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<TemplateSelect />} />
          <Route path="/create" element={<CreateEvent />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/events/:id" element={<EventDetail />} />
        </Routes>
      </main>
    </div>
  );
}
