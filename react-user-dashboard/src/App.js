import React, { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import LogoutButton from "./components/LogoutButton";
import UsersList from "./components/UsersList";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  return (
    <div className="App">
      <h1>نظام المستخدمين</h1>

      {!user ? (
        <LoginForm onLogin={setUser} />
      ) : (
        <div>
          <LogoutButton onLogout={() => setUser(null)} />
          <UsersList />
        </div>
      )}
    </div>
  );
}

export default App;