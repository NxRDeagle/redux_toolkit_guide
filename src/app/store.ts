import { configureStore } from "@reduxjs/toolkit";
import { countersReducer } from "../modules/counters/store/reducer";
import { baseApi } from "../shared/api";
import { router } from "./router";

export const extraArgument = {
  router,
};

export const store = configureStore({
  reducer: {
    counters: countersReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: { extraArgument } }).concat(
      baseApi.middleware
    ),
});
