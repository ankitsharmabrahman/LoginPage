import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="app-container">
      {isLogin ? <LoginForm /> : <RegisterForm />}

      <div className="toggle-box">
        {isLogin ? (
          <p>
            Don’t have an account?{" "}
            <button className="link-btn" onClick={() => setIsLogin(false)}>
              Register
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button className="link-btn" onClick={() => setIsLogin(true)}>
              Login
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
