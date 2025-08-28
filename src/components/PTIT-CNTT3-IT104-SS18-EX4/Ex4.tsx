import React, { useState, useCallback } from "react";

const Ex4: React.FC = () => {
  const [color, setColor] = useState("#000000"); 

  // Dùng useCallback để tối ưu render
  const handleChangeColor = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "15px" }}>
        <label>
          Màu người dùng chọn:{" "}
          <input type="color" value={color} onChange={handleChangeColor} />
        </label>
      </div>

      <div>
        <p>Màu hiển thị:</p>
        <div
          style={{
            width: "120px",
            height: "60px",
            border: "1px solid #ccc",
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

export default Ex4;
