const mongoose = require('mongoose');

const sliderSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true,  // This ensures the title is unique in the database
    },
    description: {
        type: String,
        default:""
    },
    sliderImage: {
        type: String,
    },
    images:{
        type:Array,
        default:[]
    }
    // Add any other fields you need
}, {
    timestamps: true,  // This will add createdAt and updatedAt fields automatically
});

sliderSchema.index({ title: 1 }, { unique: true });

const Slider = mongoose.model('Slider', sliderSchema);

module.exports = Slider;
