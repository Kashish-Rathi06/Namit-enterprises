const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Namit Enterprises API!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Namit Enterprises server running on port ${PORT}`);
});