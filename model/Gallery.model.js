const mongoose = require("mongoose")

const gallerySchema = mongoose.Schema({
    title: {
        type: String,
        
    },
    description: {
        type: String
    },
    images: [String],

})
module.exports = mongoose.model("Gallery", gallerySchema)