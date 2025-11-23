import React, { useState, useRef, useEffect } from "react";
import Form1 from "./Form1";
import Form2 from "./Form2";
import Form3 from "./Form3";
import Form4 from "./Form4";
import Form5 from "./Form5";
import Form6 from "./Form6";

function Dashboard() {
  const [selectedForm, setSelectedForm] = useState("form1");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const hideTimerRef = useRef(null);

  // Load selected form
  const loadForm = () => {
    switch (selectedForm) {
      case "form1":
        return <Form1 />;
      case "form2":
        return <Form2 />;
      case "form3":
        return <Form3 />;
      case "form4":
        return <Form4 />;
      case "form5":
        return <Form5 />;
      case "form6":
        return <Form6 />;
      default:
        return <Form1 />;
    }
  };

  // Start / reset auto-hide timer
  const startAutoHideTimer = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => {
      setIsSidebarOpen(false);
    }, 5000); // 5 seconds
  };

  // When sidebar opens/closes
  useEffect(() => {
    if (isSidebarOpen) {
      startAutoHideTimer();
    } else {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    }

    // Cleanup on unmount
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [isSidebarOpen]);

  // Menu click – change form + reset timer
  const handleMenuClick = (formName) => {
    setSelectedForm(formName);
    if (isSidebarOpen) {
      startAutoHideTimer();
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* TOP BAR */}
      <div style={styles.topBar}>
        {/* Hamburger icon (only when sidebar is closed) */}
        {!isSidebarOpen && (
          <button
            style={styles.menuButton}
            onClick={() => setIsSidebarOpen(true)}
          >
            &#9776;
          </button>
        )}

        <h2 style={styles.title}>Integrated Academic Audit Manager</h2>

        <div style={styles.profile}></div>
      </div>

      {/* BELOW TOP BAR: SIDEBAR + CONTENT */}
      <div style={styles.content}>
        {/* SIDEBAR (slides in and pushes content) */}
        <div
          style={{
            ...styles.sidebar,
            width: isSidebarOpen ? 230 : 0,
            padding: isSidebarOpen ? "20px" : "20px 0",
            borderRight: isSidebarOpen ? "1px solid #c1c1c1" : "none",
          }}
        >
          {/* Only show buttons when open */}
          {isSidebarOpen && (
            <>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form1")}
              >
                Form 1
              </button>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form2")}
              >
                Form 2
              </button>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form3")}
              >
                Form 3
              </button>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form4")}
              >
                Form 4
              </button>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form5")}
              >
                Form 5
              </button>
              <button
                style={styles.btn}
                onClick={() => handleMenuClick("form6")}
              >
                Form 6
              </button>
            </>
          )}
        </div>

        {/* FORM AREA – automatically expands when sidebar hidden */}
        <div style={styles.formPanel}>{loadForm()}</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    height: "100vh",
    background: "#f3f3f3",
    fontFamily: "Arial",
    display: "flex",
    flexDirection: "column",
  },

  topBar: {
    width: "100%",
    height: "60px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderBottom: "1px solid #ccc",
    position: "relative",
    boxSizing: "border-box",
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
    textAlign: "center",
  },

  profile: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "gray",
    position: "absolute",
    right: "20px",
  },

  menuButton: {
    position: "absolute",
    left: "20px",
    fontSize: "24px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    outline: "none",
  },

  content: {
    display: "flex",
    flex: 1,
    height: "calc(100vh - 60px)",
    boxSizing: "border-box",
  },

  sidebar: {
    background: "#dadada",
    overflow: "hidden",
    transition: "width 0.3s ease",
    boxSizing: "border-box",
  },

  btn: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid gray",
    cursor: "pointer",
    fontSize: "15px",
    background: "#fff",
    marginTop: "10px",
    textAlign: "left",
  },

  formPanel: {
    flex: 1,
    padding: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
  },
};

export default Dashboard;
