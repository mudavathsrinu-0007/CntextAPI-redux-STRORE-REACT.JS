import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserRole, UserSession } from "../types/placement";

interface AuthState {
  isLoggedIn: boolean;
  user: UserSession | null;
}

const initialState: AuthState = {
  isLoggedIn: false,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ email: string; role: UserRole; name?: string }>
    ) => {
      const { email, role, name } = action.payload;
      state.isLoggedIn = true;
      state.user =
        role === "faculty"
          ? {
              id: "FAC-01",
              name: name?.trim() || "Dr. Ananya Rao",
              email,
              role: "faculty",
              department: "Training & Placement Cell",
            }
          : {
              id: "STU-2026-101",
              name: name?.trim() || "Srinu Mudavath",
              email,
              role: "student",
              department: "CSE",
            };
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
