import React from "react";
import "./user.css";
import { Link } from "react-router-dom";


interface UserProps {
  name: "";
  firstName: "";
  email: "";
  password:"";
  
}

const User: React.FC<UserProps> = ({ name="test" , firstName="test", email="test@gmail.com", password="azerty" }) => {
  return (
   <main>
    <div className="user-card">
        <div className="user-info">
        <h2 className="user-name">{name}</h2>
        <p className="user-firstName">{firstName}</p>
        <p className="user-email">{email}</p>
        <p className="user-password">{"*".repeat(password.length)}</p>
        <p></p>
      </div>
    </div>


    <div className="button">
      <Link to="/todo" className="btn-link">
        to do list
      </Link>
    </div>

   </main>

       
  );
};




export default User;