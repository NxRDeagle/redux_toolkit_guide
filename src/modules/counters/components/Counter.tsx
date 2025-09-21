import { useDispatch } from "react-redux";
import { useAppSelector } from "../../../shared/redux";
import { decrementAction, incrementAction } from "../store/reducer";
import { CounterProps } from "../types";
import { selectCounter } from "../store/selectors";

export const Counter = ({ counterId }: CounterProps) => {
  const dispatch = useDispatch();
  const counterState = useAppSelector((state) =>
    selectCounter(state, counterId)
  );

  const handleIncrement = () => dispatch(incrementAction({ counterId }));

  const handleDecrement = () => dispatch(decrementAction({ counterId }));

  return (
    <div className="flex flex-row items-center justify-center gap-5 ">
      counter {counterState?.counter}
      <button
        onClick={handleIncrement}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        increment
      </button>
      <button
        onClick={handleDecrement}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        decrement
      </button>
    </div>
  );
};
