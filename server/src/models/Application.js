const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true,
    },
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
    },
    resumeUrl: String,
    coverLetter: String,
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending",
    },

},
    { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);