const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db");
const app = express();

connectDB();
app.use(express.json());

app.use("/api/users", require("./routes/userRoute"));

app.get("/", (req, res) => {
    res.send("User Management API Running");
});

app.listen(process.env.PORT || 5001, () => {
    console.log("Server running on port 5001");
});