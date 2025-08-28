import React, { useReducer } from "react";

const reducer = (state: string, action: { type: string; payload?: string }) => {
  switch (action.type) {
    case "CHANGE":
      return action.payload || state;
    default:
      return state;
  }
};

const Ex6: React.FC = () => {
  const [gender, dispatch] = useReducer(reducer, "Nam");

  return (
    <div style={{ padding: "20px" }}>
      <div>
        <label>
          <input
            type="radio"
            value="Nam"
            checked={gender === "Nam"}
            onChange={(e) =>
              dispatch({ type: "CHANGE", payload: e.target.value })
            }
          />
          Nam
        </label>
      </div>

      <div>
        <label>
          <input
            type="radio"
            value="Nữ"
            checked={gender === "Nữ"}
            onChange={(e) =>
              dispatch({ type: "CHANGE", payload: e.target.value })
            }
          />
          Nữ
        </label>
      </div>

      <div>
        <label>
          <input
            type="radio"
            value="Khác"
            checked={gender === "Khác"}
            onChange={(e) =>
              dispatch({ type: "CHANGE", payload: e.target.value })
            }
          />
          Khác
        </label>
      </div>

      <p style={{ marginTop: "15px" }}>Selected gender: {gender}</p>
    </div>
  );
};

export default Ex6;
