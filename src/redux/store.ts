import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import placementReducer from "./placementSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    placement: placementReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
