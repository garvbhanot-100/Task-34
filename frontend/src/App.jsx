import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import { getUsers, getPosts } from "./api";

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const userRes = await getUsers();
      const postRes = await getPosts();
      setUsers(userRes.data);
      setPosts(postRes.data);
      setError("");
    } catch (err) {
      setError("Could not load data. Is the server running?");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <h1>Users and Posts</h1>
      {error && <p className="error">{error}</p>}

      <UserForm onAdded={loadData} />
      <PostForm users={users} onAdded={loadData} />
      <PostList posts={posts} />
    </div>
  );
}

export default App;
