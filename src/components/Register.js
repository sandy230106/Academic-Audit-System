import React, { useState } from "react";

function Register({ onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [staffId, setStaffId] = useState("");
  const [department, setDepartment] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("faculty");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const data = { name, staffId, department, password, role };
    console.log("Register Data:", data);

    alert("Register clicked (backend will be added later)");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Integrated Academic Audit System</h2>
      <h3 style={styles.subtitle}>Register</h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label style={styles.label}>Staff ID</label>
        <input
          type="text"
          placeholder="Enter your Staff ID"
          style={styles.input}
          value={staffId}
          onChange={(e) => setStaffId(e.target.value)}
          required
        />

        <label style={styles.label}>Department</label>
        <input
          type="text"
          placeholder="Enter your department"
          style={styles.input}
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Create password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label style={styles.label}>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm password"
          style={styles.input}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <label style={styles.label}>Role</label>
        <select style={styles.input} value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="faculty">Faculty</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>

      <p style={styles.text}>
        Already have an account?{" "}
        <button type="button" onClick={onSwitchToLogin} style={styles.linkButton}>
          Login here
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

export default Register;
