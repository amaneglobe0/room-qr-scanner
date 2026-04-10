import axios from "axios";
import { MENU_DATA, CATEGORIES } from "../data/menuData";

// ── Axios instance ────────────────────────────────────────────────────────────
const axiosInstance = axios.create({
  baseURL: "/api",          // swap with real base URL when backend is ready
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const room = localStorage.getItem("roomId");
    if (room) config.headers["X-Room-Id"] = room;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("[Axios Error]", error.message);
    return Promise.reject(error);
  }
);

// ── Static API simulation (returns Axios-like response objects) ───────────────
// Replace these with real axiosInstance.get/post calls when backend is ready.

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

export const menuApi = {
  getCategories: async () => {
    await delay();
    return { data: CATEGORIES };
  },
  getByCategory: async (categoryId) => {
    await delay(500);
    const items = MENU_DATA[categoryId] || [];
    return { data: items };
  },
};

export const cartApi = {
  sync: async (items) => {
    await delay(200);
    return { data: { success: true, items } };
  },
};

export const orderApi = {
  create: async (payload) => {
    await delay(600);
    const order = {
      id:     "ORD" + Date.now(),
      items:  payload.items,
      room:   payload.room,
      status: "Pending",
      time:   new Date().toLocaleTimeString(),
    };
    return { data: order };
  },
  getStatus: async (orderId) => {
    await delay(300);
    const order = JSON.parse(localStorage.getItem("lastOrder") || "null");
    return { data: order };
  },
};

export const roomServiceApi = {
  submit: async (payload) => {
    await delay(500);
    return {
      data: {
        id:        "RS" + Date.now(),
        type:      payload.type,
        note:      payload.note,
        room:      payload.room,
        status:    "Received",
        createdAt: new Date().toISOString(),
      },
    };
  },
};

export default axiosInstance;
