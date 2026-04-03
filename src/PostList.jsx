import { useState } from "react";

export default function PostList() {
  const [posts, setPosts] = useState(["글1", "글2", "글3"]);

  return (
    <ul>
      {posts.length > 0 ? (
        posts.map((p, idx) => <li key={idx}>{p}</li>)
      ) : (
        <p>데이터가 없습니다.</p>
      )}
    </ul>
  );
}