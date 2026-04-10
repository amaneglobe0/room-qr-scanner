import { createSlice } from "@reduxjs/toolkit";

const savedRoom = localStorage.getItem("roomId");
const savedAuth = localStorage.getItem("isAuthenticated") === "true";

const appSlice = createSlice({
  name: "app",
  initialState: {
    roomId:          savedAuth ? savedRoom : null,
    activeTab:       savedAuth && savedRoom ? "home" : null,
    history:         [], // <-- track navigation history
    isAuthenticated: savedAuth,
  },
  reducers: {
    setAuthenticated(state, action) {
      state.isAuthenticated = action.payload;
      localStorage.setItem("isAuthenticated", String(action.payload));
    },
    setRoom(state, action) {
      state.roomId    = action.payload;
      state.activeTab = "home";
      state.history   = []; // reset history on new room
      localStorage.setItem("roomId", action.payload);
    },
    setActiveTab(state, action) {
      if (state.activeTab && state.activeTab !== action.payload) {
        state.history.push(state.activeTab); // push current tab to history
      }
      state.activeTab = action.payload;
    },
    goBack(state) {
      if (state.history.length > 0) {
        // pop the last tab from history
        state.activeTab = state.history.pop();
      } else {
        // fallback to home if no history
        state.activeTab = "home";
      }
    },
    resetRoom(state) {
      state.roomId          = null;
      state.activeTab       = null;
      state.history         = [];
      state.isAuthenticated = false;
      localStorage.removeItem("roomId");
      localStorage.removeItem("isAuthenticated");
    },
  },
});

export const { setAuthenticated, setRoom, setActiveTab, goBack, resetRoom } = appSlice.actions;
export default appSlice.reducer;