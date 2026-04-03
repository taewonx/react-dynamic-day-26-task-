import { useState } from "react";

export default function PostList() {
  const [posts, setPosts] = useState(["글1", "글2", "글3"]);
  const addPost = () => {
    setPosts([...posts, `글${posts.length + 1}`]);
  }
  const removePost = () => {
    setPosts(posts.slice(0, -1));
  }

  return (
    <div className="container-box">
      <h3>PostList</h3>
        <ul>
        {posts.length > 0 ? (
            posts.map((post, idx) => <li key={idx}>{post}</li>)
            ) : (
            <p>데이터가 없습니다.</p>
            )}
        {/* {posts.length > 0 && 
        posts.map((post, idx) => <li key={idx}>{post}</li>)}
        {posts.length === 0 && <p>데이터가 없습니다.</p>} */}
        </ul>
        <h4>도전과제: 리스트 수정 기능</h4>
        <button onClick={addPost}>글 추가</button>
        <button onClick={removePost}>글 삭제</button>
    </div>
  );
}