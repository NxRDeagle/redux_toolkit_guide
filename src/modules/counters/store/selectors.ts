import { AppState } from "../../../shared/redux";
import { CounterId } from "../types";

export const selectCounter = (state: AppState, counterId: CounterId) =>
  state.counters[counterId];
