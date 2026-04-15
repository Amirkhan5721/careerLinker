const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    icon: String,
},
{
    timeStamps: true,
}
);

module.exports = mongoose.model("Category", categorySchema);