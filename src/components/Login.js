import React, { useState } from "react";

function Login({ onSwitchToRegister, onLoginSuccess }) {
  const [staffId, setStaffId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = { staffId, password };

    console.log("Login Data:", data);

    onLoginSuccess(data);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Integrated Academic Audit System</h2>
      <h3 style={styles.subtitle}>Login</h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Staff ID</label>
        <input
          type="text"
          placeholder="Enter your Staff ID"
          style={styles.input}
          value={staffId}
          onChange={(e) => setStaffId(e.target.value)}
          required
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Enter your Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>

      <p style={styles.text}>
        Don’t have an account?{" "}
        <button type="button" onClick={onSwitchToRegister} style={styles.linkButton}>
          Register here
        </button>
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  title: { textAlign: "center", marginBottom: "5px" },
  subtitle: { textAlign: "center", marginBottom: "20px", color: "#555" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  label: { fontSize: "14px", marginBottom: "2px" },
  input: {
    padding: "8px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
  text: { marginTop: "15px", fontSize: "14px", textAlign: "center" },
  linkButton: {
    border: "none",
    background: "none",
    color: "blue",
    cursor: "pointer",
    textDecoration: "underline",
    padding: 0,
    fontSize: "14px",
  },
};

export default Login;
