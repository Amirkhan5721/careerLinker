const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    ownerId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    name: {
        type: String,
        required: true, 
    },
    logo: String,
    website: String,
    description: String,
    industry: String,
    companySize: String,
    location: String,

    isApproved: {
        type: boolean,
        default: false,
    },
},
{
    timeStamps: true,
},
);

module.exports = mongoose.model("Company", companySchema);

