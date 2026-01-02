const express = require("express");
const app = express();

app.use("/home", (req, res) => {
  res.send("Welcome to DevTinder Dashbord");
});

app.use("/test", (req, res) => {
  res.send("Hello from DevTinder");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
