import React from "react";

const BASE_URL = "http://localhost:3000/v1";

const LogoutButton = ({ onLogout }) => {
  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await fetch(`${BASE_URL}/auth/logout`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });
      }

      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      if (onLogout) onLogout();
    } catch (err) {
      console.error("فشل تسجيل الخروج", err);
    }
  };

  return <button onClick={handleLogout}>تسجيل الخروج</button>;
};

export default LogoutButton;