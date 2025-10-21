const mongoose = require("mongoose")

const petcategorySchema = mongoose.Schema({
    title: {
        type: String,
        
    },
    description: {
        type: String
    },
    petImage:{
        type:String
    },
    petName:{
        type:String
    }

})
module.exports = mongoose.model("PetCategory", petcategorySchema)