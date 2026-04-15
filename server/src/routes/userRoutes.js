const express = require("express");
const userController = require("../controllers/userController");

const router = express.Router();

// Register User
router.post('/register', userController.registerUser);

// Login User
router.post('/login', userController.loginUser);


module.exports = router;

