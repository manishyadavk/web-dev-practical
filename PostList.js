import React, { useEffect, useState } from "react";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 5))) // only 5 posts
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Posts from API</h2>
      {posts.map((post) => (
        <div key={post.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostList;