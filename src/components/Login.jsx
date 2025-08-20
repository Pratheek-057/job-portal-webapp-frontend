import React, { useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1) Login -> JWT
      const res = await axios.post("http://localhost:8080/login", form);
      localStorage.setItem("token", res.data);
      localStorage.setItem("username", form.username);

      // 2) Fetch role -> store
      const roleRes = await axios.get(`http://localhost:8080/user/${form.username}`);
      localStorage.setItem("role", roleRes.data.role || "USER");

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <Paper sx={{ padding: "2%", width: "50%", margin: "2% auto" }}>
      <Typography variant="h5" align="center" sx={{ fontWeight: "bold" }}>Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          fullWidth
          required
          sx={{ marginTop: 2 }}
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          required
          sx={{ marginTop: 2 }}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button type="submit" variant="contained" fullWidth sx={{ marginTop: 3 }}>
          Login
        </Button>
      </form>
    </Paper>
  );
};

export default Login;
