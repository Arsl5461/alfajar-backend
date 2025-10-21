const PetCategory=require("../model/PetCategory.model")

exports.storeee=async(req,res)=>{
    try{
        console.log(req.body);

        req.body.petImage=req?.file?.filename;

        const petcategory=await PetCategory.create(req.body)
        res.json({status:200,success:true,message:"Category Created Successfully!",petcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.index=async(req,res)=>{
    try{
        const query={}
        const petcategory=await PetCategory.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",petcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.index=async(req,res)=>{
    try{
        const query={}
        const petcategory=await PetCategory.find().sort({createdAt:-1})
        res.json({status:200,success:true,message:"Category Fetched Successfully!",petcategory})
    }
    catch(err){
        console.log(err)
    }

}
exports.destroy = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const petcategory = await PetCategory.findOneAndDelete({ _id: id })
        if (!petcategory) {
            return res.json({ status: 404, success: false, message: "Product not found" })
        }
        res.json({ status: 200, success: true, message: "Product Deleted Successfully!",petcategory })
    }
    catch (err) {
        console.log(err)
    }

}

// Update an existing slider
exports.update = async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    const petImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename
  
    try {
      const petcategory = await PetCategory.findById(id);
      if (!petcategory) {
        return res.status(404).json({
          success: false,
          message: "Slider not found",
        });
      }
  
      // Update slider properties
      petcategory.title = title || petcategory.title;
      petcategory.description = description || petcategory.description;
      if (petImage) petcategory.petImage = petImage;  // Only update the image if a new one is provided
  
      await petcategory.save();
      res.status(200).json({
        success: true,
        message: "Slider updated successfully!",
        petcategory,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        success: false,
        message: "Failed to update slider",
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
  