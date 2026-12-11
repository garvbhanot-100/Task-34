import { useState } from "react";
import { addPost } from "../api";

function PostForm({ users, onAdded }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addPost({ title, content, user });
      setTitle("");
      setContent("");
      setMessage("Post added");
      onAdded();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not add post");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Post</h2>
      <select value={user} onChange={(e) => setUser(e.target.value)} required>
        <option value="">Select user</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} required />
      <button type="submit">Add Post</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default PostForm;
