import { API_BASE } from '../constants/api';

export const getAllVendors = async () => {
  const res = await fetch(`${API_BASE}/GetBusVendors`);
  const data = await res.json();
  return { ok: res.ok, data };
};

export const getVendorById = async (id) => {
  const res = await fetch(`${API_BASE}/GetBusVendorsById?id=${id}`);
  const data = await res.json();
  return { ok: res.ok, data };
};
