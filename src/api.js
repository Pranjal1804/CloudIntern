const API_BASE = import.meta.env.VITE_API_URL || "";

export async function presign(fileName, fileType) {
  const res = await fetch(`${API_BASE}/presign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileName, fileType })
  });
  if (!res.ok) throw new Error(`Presign failed: ${res.status}`);
  return await res.json(); // { uploadUrl, fileUrl }
}

export async function createEvent(payload) {
  const res = await fetch(`${API_BASE}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Create event failed: ${res.status} ${text}`);
  }
  return await res.json(); // { eventId }
}

export async function listEvents() {
  const res = await fetch(`${API_BASE}/events`);
  if (!res.ok) throw new Error("Could not fetch events");
  return await res.json();
}

export async function getEventById(id) {
  const res = await fetch(`${API_BASE}/events/${id}`);
  if (!res.ok) throw new Error("Could not fetch event");
  return await res.json();
}
