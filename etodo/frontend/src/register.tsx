import { useState } from 'react';
import './register.css';
import { Link } from "react-router-dom";

const Register = () => {
  const [name, setNom] = useState('');
  const [firstname, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8888/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          firstname,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erreur lors de l’inscription.");
        return;
      }

      setMessage(data.message);
      window.location.href = "/login";
    } catch (error) {
      console.error("Erreur:", error);
      setMessage("Impossible de contacter le serveur.");
    }
  };

  return (
    <main className="register-container">
      <div className="register-box">
        <h1>To Do List</h1>
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="nom">Name</label>
          <input type="text" id="nom" name="nom" placeholder="Doe" required value={name} onChange = {(e) => setNom (e.target.value)} />

          <label htmlFor="prenom">Fisrtname</label>
          <input type="text" id="prenom" name="prenom" placeholder="John" required value={firstname} onChange={(e) => setPrenom(e.target.value)} />

          <label htmlFor="email">Mail</label>
          <input type="email" id="email" name="email" placeholder="john.doe@epitech.eu" required value={email} onChange={(e) => setEmail(e.target.value)}/>

          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)}/>

          <label htmlFor="confirmPassword">Password confirm</label>
          <input type="password" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>

          <button type="submit">Create account</button>
        </form>
        {message && <p className="form-message">{message}</p>}
        <p>Already registered ? <Link to="/login">Login</Link></p>
      </div>
    </main>
  );
};

export default Register;