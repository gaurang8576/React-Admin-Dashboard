import { API_BASE, COLLEGE_API_BASE } from '../constants/api';

// const { API_BASE, COLLEGE_API_BASE } = require('../constants/api');

export const getAllUsers = async (token) => {
  const res = await fetch(`${COLLEGE_API_BASE}/GetAllUsers`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  return { ok: res.ok, data };
};

export const deleteUser = async (userId) => {
  const res = await fetch(`${API_BASE}/DeleteUserByUserId?userId=${userId}`, {
    method: 'DELETE',
  });
  const data = await res.json();
  return { ok: res.ok, data };
};

export const updateUser = async (payload) => {
  const res = await fetch(`${API_BASE}/UpdateUser`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  return { ok: res.ok, data };
};

export const addUser = async (payload) => {
  const res = await fetch(`${COLLEGE_API_BASE}/AddNewUser`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  return { ok: res.ok, data };
};
