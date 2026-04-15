const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    },
    skillRequireds: [String],
    jobType: {
        type: String,
        enum: ['Full_time', 'Part_time', 'Contract'],
        required: true,
    },
    expercienceLevel: {
        type: String,
        enum: ['Junior', 'Mid', 'Senior'],
    },
    salaryMin: Number,
    salaryMax: Number,
    salaryCurrency: {
        type: String,
        default: "USD"
    },
    location: String,
    isRemote: { type: Boolean, default: false },

    isFeatured: { type: Boolean, default: false },

    status: {
        type: String,
        enum: ["active", "closed"],
        default: "active",
    },
    deadline: Date,

},
    { timestamps: true }
);

// Text search index
jobSchema.index({ title: "text", description: "text" });


module.exports = mongoose.model("Job", jobSchema);