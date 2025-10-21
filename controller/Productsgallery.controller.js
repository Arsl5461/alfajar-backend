const Productsgallery = require("../model/Productsgallery.model");

exports.productsgallery = async (req, res) => {
  try {
    // Log the incoming request body and files for debugging
    console.log("Request Body:", req.body);
    console.log("Uploaded Files:", req.files);

    const {
      title,
      price,
      categoryType,
      catsubcategory,
      dogsubcategory,
      birdsubcategory,
      smallpetssubcategory,
      description,
      sku,
      categories: categoriesRaw,
      sizes: sizesRaw,
      color: colorsRaw,
      greenImagesSizes: greenImagesSizesRaw,
      selectedSizes,
      productcode,
      warnings,
      Instructions,
      Dog,
      Cat,
      Fish,
      Bird,
      SmallPets,
      Reptiles,
    } = req.body;
    let sizes = [];
    let colors = [];
    // let uniqueColorsArray = []; // Initialize uniqueColorsArray
    let maingalleryImages = [];
    let redImages = [];
    let uniqueSizesArray = [];
    let categories = [];
    let allImages = [];
    let uniquesizesArray = [];
    let uniquecolorsArray = [];

    // Validate required fields

    // Process sizes (price is required for each size)

    // Map over sizes and handle image uploads

    // Process colors and handle file uploads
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

    // Process greenImages sizes and associated colors
    if (
      req.files["greenImages[]"] &&
      req.body.greenImagesSizes &&
      req.body.greenImagesColors
    ) {
      console.log("Green Images Sizes Raw:", req.body.greenImagesSizes); // Log the greenImagesSizes value
      console.log("Green Images Colors Raw:", req.body.greenImagesColors); // Log the greenImagesColors value

      maingalleryImages = req.body.greenImagesSizes.map((size, index) => {
        // Get the color for this size from greenImagesColors array
        const color = req.body.greenImagesColors[index] || "defaultColor"; // Fallback color if not found

        // Get the image file from greenImages[] based on the current index
        const greenImage =
          req.files["greenImages[]"] && req.files["greenImages[]"][index]
            ? req.files["greenImages[]"][index].filename
            : null;

        const galleryImage = {
          greenImagesSizes: size, // Get the size
          greenImages: greenImage, // Add the image file for this size
          Colors: color, // Add the color for this size
        };

        console.log(`Gallery Image at index ${index}:`, galleryImage); // Log the object at each iteration

        return galleryImage;
      });

      const colorssArray = categories.map((image) => image.category); // Extract the color from each gallery image
      console.log("Colors Array before Set:", colorssArray); // Log the array of colors before applying Set

      // After all images are processed, extract unique colors
      const colorsArray = maingalleryImages.map((image) => image.Colors); // Extract the color from each gallery image
      console.log("Colors Array before Set:", colorsArray); // Log the array of colors before applying Set

      // Remove duplicates using Set and store unique colors
      //   uniqueColorsArray = [...new Set(colorsArray)];

      //   console.log("Unique Colors Array:", uniqueColorsArray);  // Log the unique colors array

      // uniqueSizesArray = [...new Set(sizesArray)];

      console.log("Unique Colors Array:", uniqueSizesArray); // Log the unique colors array
    }
    const sizesArray = allImages.map((image) => image.size); // Extract the category from each gallery image
    console.log("Categories Array before Set:", sizesArray);

    uniquesizesArray = [...new Set(sizesArray)];
    console.log("======================================")
    console.log("Unique Colors Array:", uniquesizesArray); // Log the unique colors array

    const colorsArray = allImages.map((image) => image.color); // Extract the category from each gallery image
    console.log("Categories Array before Set:", colorsArray)

    uniquecolorsArray = [...new Set(colorsArray)];

    console.log("Unique Colors Array:", uniquecolorsArray); // Log the unique colors array

    // Process gallery images
    if (req.files["redImages[]"]) {
      redImages = req.files["redImages[]"].map((file) => file.filename); // Extract gallery image filenames
    }

    // if (req.files['uniqueColorsArray[]']) {
    //   orangeImages = req.files['uniqueColorsArray[]'].map(file => file.filename); // Extract gallery image filenames
    // }

    // Handle main product image and other image fields
    const productData = {
      title, // Product title
      price,
      categoryType,
      catsubcategory,
      dogsubcategory,
      birdsubcategory,
      smallpetssubcategory,
      Instructions,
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
      allImages,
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
      createdAt: new Date(), // Add createdAt field with current date and time
    };

    // Validate if mainImage is provided

    // Create the product in the database
    const product = await Productsgallery.create(productData);

    // Return the success response with product details
    res.json({
      status: 200,
      success: true,
      message: "Product Created Successfully!",
      product, // Return created product data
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

exports.gallery = async (req, res) => {
  try {
    // Extract 'categoryType' from the request query parameters
    const { productcode } = req.query;

    // Initialize the query object
    const query = {};

    // Add the 'categoryType' condition if it's provided
    if (productcode) {
      query.productcode = productcode; // This assumes 'categoryType' exists in your DB schema
    }

    // Fetch products based on the query object
    const productsgallery = await Productsgallery.find(query).sort({
      createdAt: -1,
    });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category fetched successfully!",
      productsgallery,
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

exports.viewgallery = async (req, res) => {
  try {
    const productsgallery = await Productsgallery.find();
    res.json({
      status: 200,
      success: true,
      message: "Products Fetched Successfully!",
      productsgallery,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Failed to fetch products.",
    });
  }
};

exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const addproduct = await Productsgallery.findOneAndDelete({ _id: id });
    if (!addproduct) {
      return res.json({
        status: 405,
        success: false,
        message: "Product not found",
      });
    }
    res.json({
      status: 200,
      success: true,
      message: "Product Deleted Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
  }
};
exports.get = async (req, res) => {
  try {
    const { _id } = req.params;
    const gallery = await Productsgallery.findOne({ _id });
    if (!gallery) {
      return res.json({
        message: "Gallery not found!",
        success: false,
        status: 404,
      });
    }
    return res.json({
      message: "Gallery Fetched Successfully!",
      success: true,
      status: 200,
      gallery,
    });
  } catch (err) {
    console.log(err);
  }
};
exports.updateProduct = async (req, res) => {
  try {
    // Log the request body and files
    console.log("Request Body:", req.body);
    console.log("Uploaded Files:", req.files);

    // Ensure files are uploaded
    if (!req.files || !req.files["uploadedImages[]"]) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "No files were uploaded.",
      });
    }

    // Extract data from the request
    const { id } = req.params; // Product ID to update
    const {
      title,
      productcode,
      categories,
      colors,
      isAvailable,
    } = req.body;
    
    // Prepare the data to update
    let updatedImages = [];
    
   
    // Process the uploaded images if present
    if (req.files["uploadedImages[]"]) {
      updatedImages = req.files["uploadedImages[]"].map((file, index) => {
        return {
          uploadedImages: file.filename,
          size: categories[index],
          color: colors[index],
          isAvailable: isAvailable[index] === "true",
        };
      });
    }
    let uniquesizesArray =[]
    let uniquecolorsArray = []
    const colorsArray = updatedImages.map((image) => image.color);
    const sizesArray = updatedImages.map((image) => image.size);
    uniquesizesArray = [...new Set(sizesArray)];
    uniquecolorsArray = [...new Set(colorsArray)];
    // You can now update the product with the processed data
    const updatedProductData = {
      title,
      productcode,
      allImages: updatedImages,
      uniquesizesArray:uniquesizesArray,
      uniquecolorsArray:uniquecolorsArray,
      createdAt: new Date(), 
    };

    // Find and update the product by ID (replace with actual update logic)
    const product = await Productsgallery.findByIdAndUpdate(id, updatedProductData, { new: true });

    if (!product) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "Product not found.",
      });
    }

    // Send the success response with updated product data
    res.json({
      status: 200,
      success: true,
      message: "Product Updated Successfully!",
      product,
    });

  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Failed to update product.",
      error: err.message,
    });
  }
};

