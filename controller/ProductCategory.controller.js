const ProductCategory=require("../model/ProductCategory.model")

exports.storee = async (req, res) => {
    try {
        console.log(req.body);

        // Check if a slider with the same title already exists
        const existingProductCategory= await ProductCategory.findOne({ title: req.body.title });
        if (existingProductCategory) {
            return res.status(400).json({
                success: false,
                message: "ProductCategory with this title already exists!",
            });
        }

        // If no existing slider found, proceed to create the new slider
        req.body.image = req?.file?.filename;

        const productcategory = await ProductCategory.create(req.body);

        return res.json({
            status: 200,
            success: true,
            message: "Product Category Created Successfully!",
            productcategory,
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "An error occurred while creating the ProductCategory.",
        });
    }
};

exports.index=async(req,res)=>{
    try{
        const query={}
        const productCategories=await ProductCategory.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",productCategories})
    }
    catch(err){
        console.log(err)
    }

}

exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const productcategory = await ProductCategory.findOneAndDelete({ _id: id })
        if (!productcategory) {
            return res.json({ status: 404, success: false, message: "productcategory not found" })
        }
        res.json({ status: 200, success: true, message: "productcategory Deleted Successfully!" })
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
      const productcategory = await ProductCategory.findById(id);
      
      if (!petCategory) {
        return res.status(404).json({
          success: false,
          message: "ProductCategory Category not found",  // If no pet category is found, return a 404
        });
      }
  
      // Update the pet category fields
      ProductCategory.title = title || ProductCategory.title;  // Update title if provided, otherwise keep the existing one
      ProductCategory.description = description || ProductCategory.description;  // Update description if provided
      if (petImage) petCategory.petImage = petImage;  // Update pet image only if a new image is provided
  
      // Save the updated pet category to the database
      await ProductCategory.save();
  
      // Send a success response
      res.status(200).json({
        success: true,
        message: "ProductCategory updated successfully!",
        productcategory,  // Return the updated pet category object in the response
      });
    } catch (err) {
      console.error(err);  // Log the error for debugging
      res.status(500).json({
        success: false,
        message: "Failed to update pet category",  // Return a 500 error if something goes wrong
      });
    }
  };
  