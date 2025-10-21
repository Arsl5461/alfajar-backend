const Slider=require("../model/Slider.model")

exports.storee = async (req, res) => {
    try {
        console.log(req.body);

        // Check if a slider with the same title already exists
        const existingSlider = await Slider.findOne({ title: req.body.title });
        if (existingSlider) {
            return res.status(400).json({
                success: false,
                message: "Slider with this title already exists!",
            });
        }

        // If no existing slider found, proceed to create the new slider
        req.body.sliderImage = req?.file?.filename;

        const slider = await Slider.create(req.body);

        return res.json({
            status: 200,
            success: true,
            message: "Slider Created Successfully!",
            slider,
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "An error occurred while creating the slider.",
        });
    }
};

exports.index=async(req,res)=>{
    try{
        const query={}
        const slider=await Slider.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",slider})
    }
    catch(err){
        console.log(err)
    }

}

exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const slider = await Slider.findOneAndDelete({ _id: id })
        if (!slider) {
            return res.json({ status: 404, success: false, message: "Product not found" })
        }
        res.json({ status: 200, success: true, message: "Product Deleted Successfully!" })
    }
    catch (err) {
        console.log(err)
    }

}

// Update an existing slider
exports.update = async (req, res) => {
    const { id } = req.params;  // Get the pet category ID from the URL parameters
    const { title, description } = req.body;  // Get the title and description from the request body
    const petImage = req.file ? req.file.filename : null;  // If new image file is uploaded, use the filename
    
    try {
      // Find the pet category by ID
      const petCategory = await Slider.findById(id);
      
      if (!petCategory) {
        return res.status(404).json({
          success: false,
          message: "Pet Category not found",  // If no pet category is found, return a 404
        });
      }
  
      // Update the pet category fields
      petCategory.title = title || petCategory.title;  // Update title if provided, otherwise keep the existing one
      petCategory.description = description || petCategory.description;  // Update description if provided
      if (petImage) petCategory.petImage = petImage;  // Update pet image only if a new image is provided
  
      // Save the updated pet category to the database
      await petCategory.save();
  
      // Send a success response
      res.status(200).json({
        success: true,
        message: "Pet Category updated successfully!",
        petCategory,  // Return the updated pet category object in the response
      });
    } catch (err) {
      console.error(err);  // Log the error for debugging
      res.status(500).json({
        success: false,
        message: "Failed to update pet category",  // Return a 500 error if something goes wrong
      });
    }
  };
  