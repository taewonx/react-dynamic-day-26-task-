import { useEffect, useState } from "react";
import User from "./User";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => {
  //       if(!res.ok) throw new Error("데이터를 가져오는데 실패했습니다.");
  //       return res.json();
  //     })
  //     .then((data) => setUsers(data))
  //     .catch((err) => setError(err.message));
  // }, []);
  // if (error) return <h2 style={{color: "red"}}>{error}</h2>;

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!res.ok) { throw new Error("서버 응답 없음")};
            const data = await res.json();
            setUsers(data);
            } catch (err) {
                console.error(err);
                setError("데이터를 불러오는 중 에러가 발생했습니다!");
            }
        };
        fetchUsers();
    },[]);
    if (error) return <h2 style={{color: "red"}}>{error}</h2>;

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