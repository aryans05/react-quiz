import { useReducer } from "react";

// Reducer function
function reducer(state, action) {
  switch (action.type) {
    case "dec":
      return { ...state, count: state.count - state.step };
    case "inc":
      return { ...state, count: state.count + state.step };
    case "setCount":
      return { ...state, count: action.payload };
    case "setStep":
      return { ...state, step: action.payload };
    case "reset":
      return { count: 0, step: 1 };
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

function DateCounter() {
  const initialState = { count: 0, step: 1 };
  const [state, dispatch] = useReducer(reducer, initialState);
  const { count, step } = state;

  // Create a date and move it forward/backward by count
  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  const dec = () => dispatch({ type: "dec" });
  const inc = () => dispatch({ type: "inc" });
  const defineCount = (e) =>
    dispatch({ type: "setCount", payload: Number(e.target.value) });
  const defineStep = (e) =>
    dispatch({ type: "setStep", payload: Number(e.target.value) });
  const reset = () => dispatch({ type: "reset" });

  return (
    <div className="counter">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={defineStep}
        />
        <span>{step}</span>
      </div>

      <div>
        <button onClick={dec}>-</button>
        <input type="number" value={count} onChange={defineCount} />
        <button onClick={inc}>+</button>
      </div>

      <p>{date.toDateString()}</p>

      <div>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default DateCounter;
