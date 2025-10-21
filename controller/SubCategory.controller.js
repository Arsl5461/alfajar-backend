const SubCategory=require("../model/SubCategory.model")

exports.storeee = async (req, res) => {
  try {
      console.log(req.body);

      // Check if a subcategory with the same title already exists
      const existingSubCategory = await SubCategory.findOne({ title: req.body.title });
      if (existingSubCategory) {
          return res.status(400).json({
              status: 400,
              success: false,
              message: "Subcategory with this title already exists."
          });
      }

      // Proceed if no subcategory with the same title exists
      req.body.subcategoryImage = req?.file?.filename; // Assuming you're uploading a file

      const subcategory = await SubCategory.create(req.body);

      res.json({
          status: 200,
          success: true,
          message: "Subcategory Created Successfully!",
          subcategory
      });
  } catch (err) {
      console.log(err);
      res.status(500).json({
          status: 500,
          success: false,
          message: "An error occurred while creating the subcategory.",
          error: err.message
      });
  }
};

const mongoose = require('mongoose'); // Ensure mongoose is imported

exports.index = async (req, res) => {
  try {
    const query = {};
    const { categoryId } = req.query;  // Expecting 'categoryId' in the query parameter

    console.log("🚀 ~ exports.index=async ~ categoryId:", categoryId);
    console.log("🚀 ~ Type of categoryId:", typeof categoryId);

    // Check if categoryId is provided and is valid
    if (categoryId) {
      // Check if categoryId is a valid ObjectId
      if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        return res.status(400).json({
          status: 400,
          success: false,
          message: "Invalid categoryId format. Must be a valid ObjectId."
        });
      }

      // Convert categoryId to ObjectId and add to the query
      query.categoryId =new mongoose.Types.ObjectId(categoryId);
    }

    // Find subcategories based on the query
    const subcategory = await SubCategory.find(query).sort({ createdAt: -1 });
    console.log("🚀 ~ exports.index= ~ subcategory:", subcategory)
    

    // If no subcategories are found
    if (!subcategory.length) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "No subcategories found for the specified categoryId."
      });
    }

    // Respond with the fetched subcategories
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      subcategory
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Server Error"
    });
  }
};


// exports.index=async(req,res)=>{
//   try{
//       const query={};
//       const {categoryId}=req.query;
//       console.log("🚀 ~ exports.index=async ~ category:", categoryId)
      
//      if(categoryId){
//       query.categoryId=categoryId;
//      }
//       const subcategory=await SubCategory.find(query).sort({createdAt:-1})
//       res.json({status:200,success:true,message:"Category Fetched Successfully!",subcategory})
//   }
//   catch(err){
//       console.log(err)
//   }

// }
exports.dogtrue = async (req, res) => {
  try {
    // Initial query object with dog: true
    const query = { dog: true };

    // Get categoryType from the query params
    const { categoryType } = req.query;

    // Log the categoryType for debugging
    console.log("Received categoryType:", categoryType);

    // If categoryType is provided, add it to the query
    if (categoryType) {
      query.categoryType = categoryType;
    }

    // Fetch the subcategories based on the constructed query
    const dogsubcategory = await SubCategory.find(query).sort({ createdAt: -1 });

    // Return the results
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      dogsubcategory,
    });
  } catch (err) {
    console.error("Error fetching dog subcategories:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Server error while fetching subcategories",
    });
  }
};
exports.cattrue=async(req,res)=>{
  try{
    const query = { cat: true };

    // const query = { dog: true };

    // Get categoryType from the query params
    const { categoryType } = req.query;

    // Log the categoryType for debugging
    console.log("Received categoryType:", categoryType);

    // If categoryType is provided, add it to the query
    if (categoryType) {
      query.categoryType = categoryType;
    }

      const catsubcategory=await SubCategory.find(query).sort({createdAt:-1})
      res.json({status:200,success:true,message:"Category Fetched Successfully!",catsubcategory})
  }
  catch(err){
      console.log(err)
  }

}
exports.birdtrue=async(req,res)=>{
  try{
    const query = { bird: true };

    //   // const query={};
    //   const {categoryId}=req.query;
    //   console.log("🚀 ~ exports.index=async ~ category:", categoryId)
      
    //  if(categoryId){
    //   query.categoryId=categoryId;
    //  }
      const birdsubcategory=await SubCategory.find(query).sort({createdAt:-1})
      res.json({status:200,success:true,message:"Category Fetched Successfully!",birdsubcategory})
  }
  catch(err){
      console.log(err)
  }

}
exports.smallpetstrue=async(req,res)=>{
  try{
    const query = { smallpets: true };

    //   // const query={};
    //   const {categoryId}=req.query;
    //   console.log("🚀 ~ exports.index=async ~ category:", categoryId)
      
    //  if(categoryId){
    //   query.categoryId=categoryId;
    //  }
      const smallpetssubcategory=await SubCategory.find(query).sort({createdAt:-1})
      res.json({status:200,success:true,message:"Category Fetched Successfully!",smallpetssubcategory})
  }
  catch(err){
      console.log(err)
  }

}
exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const subcategory = await SubCategory.findOneAndDelete({ _id: id })
        if (!subcategory) {
            return res.json({ status: 404, success: false, message: "Product not found" })
        }
        res.json({ status: 200, success: true, message: "Product Deleted Successfully!",subcategory })
    }
    catch (err) {
        console.log(err)
    }

}

// Update an existing slider
exports.update = async (req, res) => {
  const { id } = req.params;
  const { title, description, cat, dog,smallpets, fish, enabled, topdog, topcat } = req.body;  // Add enabled to destructuring
  const subcategoryImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename

  try {
    const subcategory = await SubCategory.findById(id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: "Product category not found",  // Fixed message from "Slider" to "Product category"
      });
    }

    // Update product category properties
    subcategory.title = title || subcategory.title;
    subcategory.description = description || subcategory.description;
    subcategory.cat = cat || subcategory.cat;
    subcategory.smallpets = smallpets || subcategory.smallpets;
    subcategory.fish = fish || subcategory.fish;

    subcategory.dog = dog || subcategory.dog;
    subcategory.topdog = topdog || subcategory.topdog;

    // If 'enabled' is provided in the request body, update it
    if (enabled !== undefined) {
      subcategory.enabled = enabled;  // Update enabled status (true/false)
    }
 
    if (topdog !== undefined) {
      subcategory.topdog = topdog;  // Update 'topdog' field
    }
    if (topcat !== undefined) {
      subcategory.topcat = topcat;  // Update 'topcat' field
    }
    // If a new category image is provided, update it
    if (subcategoryImage) {
      subcategory.subcategoryImage = subcategoryImage;
    }

    await subcategory.save();
    res.status(200).json({
      success: true,
      message: "Product category updated successfully!",
      subcategory,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to update product category",  // Fixed message from "Slider" to "Product category"
    });
  }
};

  //     try{
//         const query={};
//         const {top,status}=req.query;
//         if(top){
//             query.top=top;
//         }
//         if(status){
//             query.status=status;
//         }
//         const slider=await Slider.find(query).sort({createdAt:-1})
//         res.json({status:200,success:true,message:"Category Fetched Successfully!",slider})
//     }
//     catch(err){
//         console.log(err)
//     }

// }

// exports.destroy = async (req, res) => {
//     try {
//         const { id } = req.params;
//         console.log(id)
//         const petcategory = await PetCategory.findOneAndDelete({ _id: id })
//         if (!petcategory) {
//             return res.json({ status: 404, success: false, message: "Product not found" })
//         }
//         res.json({ status: 200, success: true, message: "Product Deleted Successfully!" })
//     }
//     catch (err) {
//         console.log(err)
//     }

// }

// // Update an existing slider
// exports.update = async (req, res) => {
//     const { id } = req.params;
//     const { title, description } = req.body;
//     const petImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename
  
//     try {
//       const petcategory = await PetCategory.findById(id);
//       if (!petcategory) {
//         return res.status(404).json({
//           success: false,
//           message: "Slider not found",
//         });
//       }
  
//       // Update slider properties
//       petcategory.title = title || petcategory.title;
//       slider.description = description || petcategory.description;
//       if (petImage) petcategory.petImage = petImage;  // Only update the image if a new one is provided
  
//       await petcategory.save();
//       res.status(200).json({
//         success: true,
//         message: "Slider updated successfully!",
//         slider,
//       });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({
//         success: false,
//         message: "Failed to update slider",
//       });
//     }
//   };
  