import React, { useReducer } from "react";

const reducer = (state: number, action: { type: string }) => {
  switch (action.type) {
    case "increase":
      return state + 1;
    default:
      return state;
  }
};

const Ex1: React.FC = () => {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{count}</h1>
      <button onClick={() => dispatch({ type: "increase" })}>Increase</button>
    </div>
  );
};

export default Ex1;
