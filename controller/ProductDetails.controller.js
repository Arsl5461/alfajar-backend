const ProductDetails=require("../model/ProductDetails.model")

exports.storeee = async (req, res) => {
    try {
        const { title, color } = req.body;

        // Check if required fields are provided
        if (!title || !color) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Title and size are required."
            });
        }

        // Check if a product with the same title and size already exists
        const existingProduct = await ProductDetails.findOne({ title, color });
        if (existingProduct) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "A product with the same title and size already exists."
            });
        }

        // Handle the image file (if any)
        if (req?.file?.filename) {
            req.body.GImage = req.file.filename;  // Store the filename in the product details
        } else {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Image file is required."
            });
        }

        // Create the product with the details provided
        const productDetails = await ProductDetails.create(req.body);

        res.json({
            status: 200,
            success: true,
            message: "Product Created Successfully!",
            productdetails: productDetails
        });
    } catch (err) {
        console.error("Error creating product:", err);  // Log error details
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error creating product",
            error: err.message
        });
    }
};

exports.index=async(req,res)=>{
    try{
        const query={}
        const productdetails=await ProductDetails.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",productdetails})
    }
    catch(err){
        console.log(err)
    }

}
exports.index=async(req,res)=>{
    try{
        const query={}
        const productdetails=await ProductDetails.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",productdetails})
    }
    catch(err){
        console.log(err)
    }

}
exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const productdetails = await ProductDetails.findOneAndDelete({ _id: id })
        if (!productdetails) {
            return res.json({ status: 404, success: false, message: "Product not found" })
        }
        res.json({ status: 200, success: true, message: "Product Deleted Successfully!",productdetails })
    }
    catch (err) {
        console.log(err)
    }

}

// Update an existing slider
exports.update = async (req, res) => {
    const { id } = req.params;
    const { title, color } = req.body;
    const GImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename
  
    try {
      const productdetails = await ProductDetails.findById(id);
      if (!productdetails) {
        return res.status(404).json({
          success: false,
          message: "Product details not found",
        });
      }
  
      // Update product details properties
      productdetails.title = title || productdetails.title;
    //   productdetails.description = description || productdetails.description;
      productdetails.color = color || productdetails.color;
      
      // Update color fields if they are provided
    //   productdetails.red = red || productdetails.red;
    //   productdetails.blue = blue || productdetails.blue;
    //   productdetails.black = black || productdetails.black;
    //   productdetails.white = white || productdetails.white;
    //   productdetails.orange = orange || productdetails.orange;
    //   productdetails.yellow = yellow || productdetails.yellow;
    //   productdetails.purple = purple || productdetails.purple;
    //   productdetails.grey = grey || productdetails.grey;
    //   productdetails.green = green || productdetails.green;
    //   productdetails.aqua = aqua || productdetails.aqua;
    //   productdetails.pink = pink || productdetails.pink;
    //   productdetails.brown = brown || productdetails.brown;
    //   productdetails.multicolor = multicolor || productdetails.multicolor;
  
      // Only update the image if a new one is provided
      if (GImage) productdetails.GImage = GImage;
  
      // Save the updated product details
      await productdetails.save();
      res.status(200).json({
        success: true,
        message: "Product details updated successfully!",
        productdetails,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        success: false,
        message: "Failed to update product details",
      });
    }
  };
  