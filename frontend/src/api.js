const API_BASE = '/api';

export async function fetchPeople() {
  const res = await fetch(`${API_BASE}/people`);
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function fetchPerson(id) {
  const res = await fetch(`${API_BASE}/people/${id}`);
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function createPerson(data) {
  const res = await fetch(`${API_BASE}/people`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function updatePerson(id, data) {
  const res = await fetch(`${API_BASE}/people/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function deletePerson(id) {
  const res = await fetch(`${API_BASE}/people/${id}`, {
    method: 'DELETE',
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}
