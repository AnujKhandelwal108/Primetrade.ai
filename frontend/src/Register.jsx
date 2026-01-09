import { useState } from "react";
import API from "./api";

function Register({ setPage }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const submit = async () => {
    try {
      await API.post("/auth/register", form);
      setMessage("Registration successful");
      setTimeout(() => setPage("login"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      /><br/>

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      /><br/>

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      /><br/>

      <button onClick={submit}>Register</button>

      <p>{message}</p>

      <button onClick={() => setPage("login")}>Go to Login</button>
    </>
  );
}

export default Register;
