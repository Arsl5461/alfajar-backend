const MainProducts = require("../model/MainProducts.model");

exports.mainproducts = async (req, res) => {
  try {
    // Log the incoming request body and files for debugging
    console.log("Request Body:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      title,
      description,
      price,
      categoryType,
      subcategory,
      catsubcategory,
      dogsubcategory,
      birdsubcategory,
      smallpetssubcategory,
      sku,
      sizes: sizesRaw,
      color: colorsRaw,
      greenImagesSizes: greenImagesSizesRaw,
      selectedSizes,
      productcode,
      warnings,
      instructions,
      Dog,
      Cat,
      Fish,
      Bird,
      SmallPets,
      Reptiles,
      metaTitle,
      metaDescription,
      metaKeywords
    } = req.body;
   
    let sizes = [];
    let colors = [];
    // let uniqueColorsArray = []; // Initialize uniqueColorsArray
    let maingalleryImages = [];
    let redImages = [];
    let uniqueSizesArray = [];
    let categories = [];
    let allSizes = [];
    let uniquesizesArray = [];
    let uniquecolorsArray = [];
    let allImages = [];

    if (req.body.sizes && req.body.colors) {
      console.log("Sizes Raw:", req.body.sizes); // Log the sizes value
      console.log("Colors Raw:", req.body.colors); // Log the colors value
      console.log("Availability Raw:", req.body.isAvailable); // Log the availability value
      console.log("heights Raw:", req.body.heights); // Log the availability value

      // Now, map through the sizes array
      allSizes = req.body.sizes.map((size, index) => {
        // Get the availability value from isAvailable[]
        const isAvailable =
          req.body.isAvailable && req.body.isAvailable[index] === "true"; // Convert string to boolean

        // Get the color value from colors[]
        const color =
          req.body.colors && req.body.colors[index]
            ? req.body.colors[index]
            : null;
        const height =
          req.body.heights && req.body.heights[index]
            ? req.body.heights[index]
            : null;
        const width =
          req.body.widths && req.body.widths[index]
            ? req.body.widths[index]
            : null;
        const length =
          req.body.lengths && req.body.lengths[index]
            ? req.body.lengths[index]
            : null;
        const price =
          req.body.prices && req.body.prices[index]
            ? req.body.prices[index]
            : null;
        const neckgirth =
          req.body.neckgirths && req.body.neckgirths[index]
            ? req.body.neckgirths[index]
            : null;
        const chestgirth =
          req.body.chestgirths && req.body.chestgirths[index]
            ? req.body.chestgirths[index]
            : null;
        const dimension =
          req.body.dimensions && req.body.dimensions[index]
            ? req.body.dimensions[index]
            : null;
        const lifestage =
          req.body.lifestages && req.body.lifestages[index]
            ? req.body.lifestages[index]
            : null;
        const weight =
          req.body.weights && req.body.weights[index]
            ? req.body.weights[index]
            : null;

        const allSize = {
          size: size, // Use size instead of category
          color: color, // Add the color
          isAvailable: isAvailable, // Add availability (true/false)
          height: height,
          width: width,
          length: length,
          price: price,
          neckgirth: neckgirth,
          chestgirth: chestgirth,
          dimension: dimension,
          lifestage: lifestage,
          weight: weight,
        };

        console.log(`All Image at index ${index}:`, allSize); // Log the object at each iteration

        return allSize;
      });

      console.log("Processed allSizes:", allSizes); // Logs the final processed images array
    }
    if (
      req.files["uploadedImages[]"] &&
      req.body.categories &&
      req.body.colors
    ) {
      console.log("Categories Raw:", req.body.categories); // Log the categories value
      console.log("Colors Raw:", req.body.colors); // Log the colors value
      console.log("Availability Raw:", req.body.isAvailable); // Log the availability value

      allImages = req.body.categories.map((category, index) => {
        // Get the image file from uploadedImages[] based on the current index
        const uploadedImage =
          req.files["uploadedImages[]"] && req.files["uploadedImages[]"][index]
            ? req.files["uploadedImages[]"][index].filename
            : null;

        // Get the availability value from isAvailable[]
        const isAvailable =
          req.body.isAvailable && req.body.isAvailable[index] === "true"; // Convert string to boolean

        // Get the color value from colors[]
        const color =
          req.body.colors && req.body.colors[index]
            ? req.body.colors[index]
            : null;

        const allImage = {
          size: category, // Get the category name
          uploadedImages: uploadedImage, // Add the image file for this category
          color: color, // Add the color
          isAvailable: isAvailable, // Add availability (true/false)
        };

        console.log(`All Image at index ${index}:`, allImage); // Log the object at each iteration

        return allImage;
      });

      console.log("Processed allImages:", allImages); // Logs the final processed images array
    }
    const keywordsArray = metaKeywords.split(",").map((kw) => kw.trim());
    const categoriesArray = allImages.map((image) => image.size); // Extract the category from each gallery image
    console.log("Categories Array before Set:", categoriesArray);

    uniquesizesArray = [...new Set(categoriesArray)];

    console.log("Unique Colors Array:", uniquesizesArray); // Log the unique colors array

    const colorsArray = allImages.map((image) => image.color); // Extract the category from each gallery image
    console.log("Categories Array before Set:", colorsArray);


    uniquecolorsArray = [...new Set(colorsArray)];
    console.log("'''''''''''''''''''''''''''''''''''''''''''")
    console.log("Unique Colors Array:", uniquecolorsArray); // Log the unique colors array

    // Handle main product image and other image fields
    const productData = {
      title,
      description,
      price,
      categoryType,
      subcategory,
      catsubcategory,
      dogsubcategory,
      birdsubcategory,
      smallpetssubcategory,
      instructions,
      productcode,
      warnings,
      Dog,
      Cat,
      Fish,
      Bird,
      SmallPets,
      Reptiles,
      description, // Product description
      sku, // SKU
      sizes, // Sizes
      colors, // Colors
      redImages, // Gallery images
      maingalleryImages, // Gallery images
      allSizes,
      allImages,
      metaInfo:{
        title:metaTitle,
        description:metaDescription,
        keywords:keywordsArray
      },
      uniquecolorsArray,
      uniqueSizesArray,
      uniquesizesArray,
      categories,
      image: req.files["image"]
        ? `/uploads/${req.files["image"][0].filename}`
        : null, // Main product image
      mainImage: req.files["mainImage"]
        ? req.files["mainImage"][0].filename
        : null, // Main image filename
      dImage: req.files["dImage"] ? req.files["dImage"][0].filename : null, // Additional image filename
    };
    // Create the product in the database
    const mainproduct = await MainProducts.create(productData);

    // Return the success response with product details
    res.json({
      status: 200,
      success: true,
      message: "Product Created Successfully!",
      mainproduct, // Return created product data
    });
  } catch (err) {
    // Log error for debugging
    console.error("Error adding product:", err);

    // Send a failure response
    res.status(500).json({
      status: 500,
      success: false,
      message: "Failed to create product.",
      error: err.message,
    });
  }
};

// exports.mainproducts = async (req, res) => {
//     try {
//       // Log the incoming request body and files for debugging
//       console.log("Request Body:", req.body);  // Log the incoming request body
//       console.log("Uploaded Files:", req.files);  // Log the uploaded files

//       // Send a response indicating that data has been logged
//       res.json({
//         status: 200,
//         success: true,
//         message: "Request data logged successfully.",
//       });
//     } catch (err) {
//       // Log error for debugging
//       console.error("Error logging data:", err);

//       // Send a failure response
//       res.status(500).json({
//         status: 500,
//         success: false,
//         message: "Failed to log request data.",
//         error: err.message,
//       });
//     }
//   };

// exports.updateStepOne = async (req, res) => {
//   try {
//     // Log the incoming request method, URL, and body for debugging
//     console.log("API Call:", req.method, req.originalUrl);
//     console.log("Request Body:", req.body);

//     // Get the StepOne ID from the request params
//     const stepOneId = req.params.id; // Assuming the ID is in the URL parameter 'id'
//     console.log("StepOne ID received:", stepOneId);

//     // Fetch the StepOne data based on the ID
//     const stepOne = await StepOne.findById(stepOneId); // Fetching from the database

//     // If no StepOne document is found, return a 404 error
//     if (!stepOne) {
//       return res.status(404).json({ message: "StepOne not found" });
//     }

//     // Log the fetched StepOne data for debugging
//     console.log("Fetched StepOne data:", stepOne);

//     // Return the StepOne data in the response
//     res.status(200).json({
//       message: "StepOne fetched successfully",
//       stepOne: stepOne, // Send the fetched StepOne document
//     });

//   } catch (err) {
//     // Handle any errors during the process
//     console.error("Error in updateStepOne:", err);
//     res.status(500).json({
//       message: "Error processing the request",
//       error: err.message,
//     });
//   }
// };

// exports.step = async (req, res) => {
//   try {
//     // Extract 'categoryType' from the request query parameters
//     const { productcode } = req.query;

//     // Initialize the query object
//     const query = {};

//     // Add the 'categoryType' condition if it's provided
//     if (productcode) {
//       query.productcode = productcode; // This assumes 'categoryType' exists in your DB schema
//     }

//     // Fetch products based on the query object
//     const stepone = await StepOne.find(query).sort({ createdAt: -1 });

//     // Return the response with the fetched products
//     res.json({
//       status: 200,
//       success: true,
//       message: "Category fetched successfully!",
//       stepone,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       status: 500,
//       success: false,
//       message: "Error fetching data",
//     });
//   }
// };

// exports.viewstep = async (req, res) => {
//     try {
//       // Extract 'categoryType' from the request query parameters

//       // Fetch products based on the query object
//       const stepone = await StepOne.find().sort({ createdAt: -1 });

//       // Return the response with the fetched products
//       res.json({
//         status: 200,
//         success: true,
//         message: "Category fetched successfully!",
//         stepone,
//       });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({
//         status: 500,
//         success: false,
//         message: "Error fetching data",
//       });
//     }
//   };

// exports.viewstep = async (req, res) => {
//   try {
//     const stepone = await StepOne.find();
//     res.json({
//       status: 200,
//       success: true,
//       message: "Products Fetched Successfully!",
//       stepone,
//     });
//   } catch (err) {
//     console.error("Error fetching products:", err);
//     res.status(500).json({
//       status: 500,
//       success: false,
//       message: "Failed to fetch products.",
//     });
//   }
// };
exports.mainproduct = async (req, res) => {
  try {
    // Extract 'categoryType' from the request query parameters
    const { productcode } = req.query;
    // console.log(productcode)
    // Initialize the query object
    const query = {};

    // // Add the 'categoryType' condition if it's provided
    if (productcode) {
      query.productcode = productcode; // This assumes 'categoryType' exists in your DB schema
    }

    // // Fetch products based on the query object
    const mainproduct = await MainProducts.find(query).sort({
      createdAt: -1,
    });
    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category fetched successfully!",
      mainproduct,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error fetching data",
    });
  }
};
