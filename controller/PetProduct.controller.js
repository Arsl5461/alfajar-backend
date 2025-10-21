const PetProductCategory=require("../model/PetProduct.model")

exports.storeee=async(req,res)=>{
    try{
        console.log(req.body);

        req.body.petProductImage=req?.file?.filename;

        const petproductcategory=await PetProductCategory.create(req.body)
        res.json({status:200,success:true,message:"Category Created Successfully!",petproductcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.index=async(req,res)=>{
    try{
        const query={}
        const petproductcategory=await PetProductCategory.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",petproductcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.index=async(req,res)=>{
    try{
        const query={}
        const petproductcategory=await PetProductCategory.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",petproductcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const petproductcategory = await PetProductCategory.findOneAndDelete({ _id: id })
        if (!petproductcategory) {
            return res.json({ status: 404, success: false, message: "Product not found" })
        }
        res.json({ status: 200, success: true, message: "Product Deleted Successfully!",petproductcategory })
    }
    catch (err) {
        console.log(err)
    }

}

// Update an existing slider
// exports.update = async (req, res) => {
//     const { id } = req.params;
//     const { title, description } = req.body;
//     const petProductImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename
  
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
//       petcategory.description = description || petcategory.description;
//       if (petProductImage) petcategory.petProductImage = petProductImage;  // Only update the image if a new one is provided
  
//       await petcategory.save();
//       res.status(200).json({
//         success: true,
//         message: "Slider updated successfully!",
//         petcategory,
//       });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({
//         success: false,
//         message: "Failed to update slider",
//       });
//     }
//   };