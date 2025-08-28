import React, { useReducer } from "react";

const reducer = (state: string, action: { type: string; payload?: string }) => {
  switch (action.type) {
    case "CHANGE":
      return action.payload || "";
    default:
      return state;
  }
};

const Ex5: React.FC = () => {
  const [text, dispatch] = useReducer(reducer, "");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>{text || "Input change"}</h1>
      <input
        type="text"
        value={text}
        placeholder="Input change"
        onChange={(e) =>
          dispatch({ type: "CHANGE", payload: e.target.value })
        }
        style={{ padding: "8px", width: "250px" }}
      />
    </div>
  );
};

export default Ex5;
