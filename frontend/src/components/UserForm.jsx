import { useState } from "react";
import { addUser } from "../api";

function UserForm({ onAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addUser({ name, email });
      setName("");
      setEmail("");
      setMessage("User added");
      onAdded();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not add user");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add User</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button type="submit">Add User</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default UserForm;
