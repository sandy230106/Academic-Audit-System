import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/pages/Dashboard";

function App() {
  const [screen, setScreen] = useState("login");
  const [loggedUser, setLoggedUser] = useState(null);

  if (screen === "dashboard") {
    return <Dashboard user={loggedUser} />;
  }

  if (screen === "register") {
    return (
      <Register
        onSwitchToLogin={() => setScreen("login")}
      />
    );
  }

  return (
    <Login
      onSwitchToRegister={() => setScreen("register")}
      onLoginSuccess={(userData) => {
        setLoggedUser(userData);
        setScreen("dashboard");
      }}
    />
  );
}

export default App;
