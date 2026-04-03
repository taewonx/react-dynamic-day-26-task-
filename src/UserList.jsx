import { useEffect, useState } from "react";
import User from "./User";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="container-box">
        <h3>UserList</h3>
      {users.length > 0 && users.map((user) => <User key={user.id} name={user.name} />)}
      {users.length === 0 && <p>로딩 중...</p>}
      {/* {users.length > 0 ? (
        users.map((user) => <p key={user.id}>{user.name}</p>)
      ) : (
        <p>로딩 중...</p>
      )}; */}
    </div>
  );
}