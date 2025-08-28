import React, { useMemo } from "react";

interface User {
  id: number;
  name: string;
  age: number;
}

const Ex2: React.FC = () => {
  const users: User[] = [
    { id: 1, name: "Alice", age: 17 },
    { id: 2, name: "Bob", age: 20 },
    { id: 3, name: "Charlie", age: 22 },
    { id: 4, name: "David", age: 15 },
    { id: 5, name: "Eve", age: 19 },
  ];

  const filteredUsers = useMemo(() => {
    console.log("Lọc lại danh sách người dùng...");
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ex2;
