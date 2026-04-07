require("dotenv").config();
const mysql = require("mysql2");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors")

const app = express();
const port = process.env.PORT;
const privatekey = process.env.SECRET;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "http://localhost:5173"
}));

const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST,
  port: process.env.MYSQL_PORT,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE
});


connection.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    process.exit(1);
  } else {
    console.log("Connected to MySQL database");
  }
});

function waitForMySQL(callback) {
  const check = () => {
    connection.ping((err) => {
      if (err) {
        console.log("MySQL not ready yet, retrying in 1s...");
        setTimeout(check, 1000);
      } else {
        console.log("MySQL is ready!");
        callback();
      }
    });
  };
  check();
}

app.listen(port, () => console.log(`Backend running on port ${port}`));

module.exports = { connection, app, bcrypt, jwt, privatekey };
