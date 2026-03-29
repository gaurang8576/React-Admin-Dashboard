import { API_BASE } from '../constants/api';

export const loginUser = async ({ userName, password }) => {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName, password }),
  });
  const data = await res.json();
  return { ok: res.ok, data };
};

export const registerUser = async (payload) => {
  const res = await fetch(`${API_BASE}/AddNewUser`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  return { ok: res.ok, data };
};
