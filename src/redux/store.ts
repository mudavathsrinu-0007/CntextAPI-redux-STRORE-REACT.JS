import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import counterReducer from "./counterSlice";
import placementReducer from "./placementSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer,
    placement: placementReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
