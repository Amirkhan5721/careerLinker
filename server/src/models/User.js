const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false // hide password in queries
    },
    role: {
        type: String,
        enum: ["jobSeeker", "employer", "admin"],
        default: "jobSeeker"
    },
    phone: String,
    profilePicture: String,

    // Job seeker fields
    skills: [String],

    experienceLevel: {
        type: String,
        enum: ["junior", "mid", "senior"],
    },
    resumeUrl: String,
    bio: String,
    location: String,
},
    { timeStamps: true },
)

module.exports = mongoose.model("User", userSchema);

