const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const userRoutes = require("./routes/userRoutes");


const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(helmet())
app.use(morgan("tiny"));

// test route
app.get("/start", (req, res) => {
    res.send("CareerLinker app start working...")
})

// Api Middleware
app.use('api/v1/auth', userRoutes);


module.exports = app;