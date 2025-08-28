import React, { useReducer, useState } from "react";

interface Task {
  id: number;
  name: string;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "DELETE"; payload: number };

const taskReducer = (state: Task[], action: Action): Task[] => {
  switch (action.type) {
    case "ADD":
      if (!action.payload.trim()) return state;
      return [...state, { id: Date.now(), name: action.payload }];
    case "DELETE":
      return state.filter((task) => task.id !== action.payload);
    default:
      return state;
  }
};

const Ex8: React.FC = () => {
  const [tasks, dispatch] = useReducer(taskReducer, [
    { id: 1, name: "Quét nhà" },
    { id: 2, name: "Giặt quần áo" },
    { id: 3, name: "Code" },
  ]);
  const [input, setInput] = useState("");

  const handleAddTask = () => {
    dispatch({ type: "ADD", payload: input });
    setInput("");
  };

  const handleDeleteTask = (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa?");
    if (confirmDelete) {
      dispatch({ type: "DELETE", payload: id });
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
      <button
        onClick={handleAddTask}
        style={{
          padding: "8px 16px",
          marginBottom: "10px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Thêm
      </button>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
              padding: "8px",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          >
            {task.name}
            <button
              onClick={() => handleDeleteTask(task.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ex8;
