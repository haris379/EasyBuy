import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userId: localStorage.getItem("userId"),
    userName: localStorage.getItem("userName"),
    role: localStorage.getItem("role"),
  },
  reducers: {
    setUser: (state, action) => {
      const { userId, userName, role } = action.payload;
      state.userId = userId;
      state.userName = userName;
      state.role = role;
      localStorage.setItem("userId", userId);
      localStorage.setItem("userName", userName);
      localStorage.setItem("role", role);
    },
    clearUser: (state) => {
      state.userId = null;
      state.userName = null;
      state.role = null;
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      localStorage.removeItem("role");
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
