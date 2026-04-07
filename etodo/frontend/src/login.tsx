import { useState } from "react";
import './login.css';
import { Link } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8888/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erreur lors de la connexion.");
        return;
      }
      setMessage(data.message);
      localStorage.setItem("jwtToken", data.token);
        const check = await fetch("http://localhost:8888/protected", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("jwtToken")
        },
      });
      const checkData = await check.json();
      console.log("Protected data:", checkData);
      window.location.href = "/todo";
    } catch (error) {
      console.error("Erreur:", error);
      setMessage("Impossible de contacter le serveur.");
    }
  };

  return (
    <main className="login-container">
      <div className="login-box">
        <h1>To Do List</h1>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Mail</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="john.doe@epitech.eu"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Connect</button>
        </form>
        {message && <p className="form-message">{message}</p>}
        <p>Not register yet ? <Link to="/register">Sign Up</Link></p>
      </div>
    </main>
  );
};

export default Login;