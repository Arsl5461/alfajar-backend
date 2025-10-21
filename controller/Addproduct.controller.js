const AddProduct = require("../model/AddProduct.model");
const Fuse = require("fuse.js");
const path = require("path");
const fs = require("fs");

exports.addProduct = async (req, res) => {
  try {
    const {
      title,
      productcode,
      description,
      price,
      fabric,
      productcategory,
      color,
      weight,
      quantity,
    } = req.body;
    console.log(req.files)
    if (!title) {
      return res.json({
        status: 500,
        success: false,
        message: "Title and mainImage are required.",
      });
    }

    const mainImageFileName = req.files.mainImage[0].filename; 
    const galleryImageFileNames = req.files["galleryImages[]"]
      ? req.files["galleryImages[]"].map((file) => file.filename) 
      : [];

    const newProduct = await AddProduct.create({
      title,
      productcode,
      description,
      price,
      sku:productcode,
      fabric,
      color,
      productcategory,
      weight,
      quantity,
      mainImage: mainImageFileName,
      galleryImages: galleryImageFileNames,
    });

    return res.json({
      success: true,
      message: "Product created successfully",
      status: 200
    });
  } catch (error) {
    console.error("Add Product Error:", error);
  return  res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await AddProduct.findById(productId);
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: "Product not found" 
      });
    }

    // 1. Update basic fields - FIXED: Proper field checking
    const { title, productcode, description, price, quantity, fabric, color, weight } = req.body;
    
    if (title) product.title = title;
    if (productcode) product.productcode = productcode;
    if (description) product.description = description;
    if (price) product.price = price;
    if (quantity) product.quantity = quantity;
    if (fabric) product.fabric = fabric;
    if (color) product.color = color;
    if (weight) product.weight = weight;

    // 2. Handle main image update
    if (req.files?.['mainImage']?.[0]) {
      // Delete old image if exists
      if (product.mainImage) {
        const oldPath = path.join(__dirname, "..", "uploads", product.mainImage);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      product.mainImage = req.files['mainImage'][0].filename;
    }

    // 3. Handle gallery images
    let gallery = product.galleryImages || [];

    // Parse existing images to keep
    if (req.body.existingGalleryImages) {
      try {
        const keptImages = JSON.parse(req.body.existingGalleryImages);
        // Remove images that weren't kept
        gallery = gallery.filter(img => keptImages.includes(img));
      } catch (e) {
        console.error("Error parsing existingGalleryImages:", e);
      }
    }

    // Handle updated existing images
    if (req.files) {
      Object.keys(req.files).forEach(field => {
        const match = field.match(/^updatedGalleryImages\[(\d+)\]$/);
        if (match) {
          const index = parseInt(match[1]);
          if (gallery[index]) {
            // Delete old image
            const oldPath = path.join(__dirname, "..", "uploads", gallery[index]);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            // Update with new image
            gallery[index] = req.files[field][0].filename;
          }
        }
      });
    }

    // Add new gallery images
    if (req.files?.['galleryImages[]']) {
      req.files['galleryImages[]'].forEach(file => {
        gallery.push(file.filename);
      });
    }

    product.galleryImages = gallery;

    // Save changes
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (err) {
    console.error("Update error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error during update",
      error: err.message,
    });
  }
};



exports.updateProductStatus = async (req, res) => {
  try {
    const productId = req.params.id; // Get the product ID from the request URL
    console.log("Updating product status with ID:", productId);

    // Find the existing product by ID
    const product = await AddProduct.findById(productId);
    if (!product) {
      console.error("Product not found");
      return res.status(404).json({ message: "Product not found" });
    }

    // Log the incoming request body for debugging
    console.log("Request Body:", req.body);

    // Extract the status from the request body
    const { status } = req.body;

    // Check and update status
    if (status) {
      product.status = status; // Set the new status (e.g., 'Active' or 'Inactive')
      console.log("Updated product status to:", status);
    } else {
      return res.status(400).json({ message: "Status not provided" });
    }

    // Save the updated product
    await product.save();

    // Return success response
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product status updated successfully",
      product,
    });
  } catch (err) {
    console.error("Error in updateProductStatus:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error updating product status",
      error: err.message,
    });
  }
};
exports.updateProductTopProducts = async (req, res) => {
  try {
    const productId = req.params.id; // Get the product ID from the request URL
    console.log("Updating product TopProducts status with ID:", productId);

    // Find the existing product by ID
    const product = await AddProduct.findById(productId);
    if (!product) {
      console.error("Product not found");
      return res.status(404).json({ message: "Product not found" });
    }

    // Log the incoming request body for debugging
    console.log("Request Body:", req.body);

    // Extract the TopProducts status from the request body
    const { TopProducts } = req.body;

    // Check and update the TopProducts status
    if (TopProducts !== undefined) {
      // Check if TopProducts is provided
      product.TopProducts = TopProducts; // Set the new TopProducts value (true or false)
      console.log("Updated product TopProducts to:", TopProducts);
    } else {
      return res
        .status(400)
        .json({ message: "TopProducts field not provided" });
    }

    // Save the updated product
    await product.save();

    // Return success response
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product TopProducts updated successfully",
      product,
    });
  } catch (err) {
    console.error("Error in updateProductTopProducts:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error updating product TopProducts",
      error: err.message,
    });
  }
};
exports.updateProductTopProducts = async (req, res) => {
  try {
    const productId = req.params.id; // Get the product ID from the request URL
    console.log("Updating product TopProducts status with ID:", productId);

    // Find the existing product by ID
    const product = await AddProduct.findById(productId);
    if (!product) {
      console.error("Product not found");
      return res.status(404).json({ message: "Product not found" });
    }

    // Log the incoming request body for debugging
    console.log("Request Body:", req.body);

    // Extract the TopProducts status from the request body
    const { TopProducts } = req.body;

    // Check and update the TopProducts status
    if (TopProducts !== undefined) {
      // Check if TopProducts is provided
      product.TopProducts = TopProducts; // Set the new TopProducts value (true or false)
      console.log("Updated product TopProducts to:", TopProducts);
    } else {
      return res
        .status(400)
        .json({ message: "TopProducts field not provided" });
    }

    // Save the updated product
    await product.save();

    // Return success response
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product TopProducts updated successfully",
      product,
    });
  } catch (err) {
    console.error("Error in updateProductTopProducts:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error updating product TopProducts",
      error: err.message,
    });
  }
};

exports.updateProductFactureProducts = async (req, res) => {
  try {
    const productId = req.params.id; // Get the product ID from the request URL
    console.log("Updating product factureProducts status with ID:", productId);

    // Find the existing product by ID
    const product = await AddProduct.findById(productId);
    if (!product) {
      console.error("Product not found");
      return res.status(404).json({ message: "Product not found" });
    }

    // Log the incoming request body for debugging
    console.log("Request Body:", req.body);

    // Extract the factureProducts status from the request body
    const { factureProducts } = req.body;

    // Check and update the factureProducts status
    if (factureProducts !== undefined) {
      // Check if factureProducts is provided
      product.factureProducts = factureProducts; // Set the new factureProducts value (true or false)
      console.log("Updated product factureProducts to:", factureProducts);
    } else {
      return res
        .status(400)
        .json({ message: "factureProducts field not provided" });
    }

    // Save the updated product
    await product.save();

    // Return success response
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product factureProducts updated successfully",
      product,
    });
  } catch (err) {
    console.error("Error in updateProductFactureProducts:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error updating product factureProducts",
      error: err.message,
    });
  }
};
exports.updateProductTopDeals = async (req, res) => {
  try {
    const productId = req.params.id; // Get the product ID from the request URL
    console.log("Updating product TopDeals status with ID:", productId);

    // Find the existing product by ID
    const product = await AddProduct.findById(productId);
    if (!product) {
      console.error("Product not found");
      return res.status(404).json({ message: "Product not found" });
    }

    // Log the incoming request body for debugging
    console.log("Request Body:", req.body);

    // Extract the TopDeals status from the request body
    const { TopDeals } = req.body;

    // Check and update the TopDeals status
    if (TopDeals !== undefined) {
      // Check if TopDeals is provided
      product.TopDeals = TopDeals; // Set the new TopDeals value (true or false)
      console.log("Updated product TopDeals to:", TopDeals);
    } else {
      return res.status(400).json({ message: "TopDeals field not provided" });
    }

    // Save the updated product
    await product.save();

    // Return success response
    res.status(200).json({
      status: 200,
      success: true,
      message: "Product TopDeals updated successfully",
      product,
    });
  } catch (err) {
    console.error("Error in updateProductTopDeals:", err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error updating product TopDeals",
      error: err.message,
    });
  }
};

// Function to fetch all products
// exports.index = async (req, res) => {
//   try {
//     const addproduct = await AddProduct.find();
//     res.json({
//       status: 200,
//       success: true,
//       message: "Products Fetched Successfully!",
//       addproduct,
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

exports.index = async (req, res) => {
  try {
    const query = {};
    const addproduct = await AddProduct.find().sort({ createdAt: -1 });
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
  }
};

exports.productdetails = async (req, res) => {
  try {
    const { title } = req.params; // Extract the title from URL parameters
    console.log(title)
    // Define the query object
    const query = title ? { title: title } : {}; // Filter by title if it exists, otherwise return all

    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });

    if (addproduct.length > 0) {
      res.json({
        status: 200,
        success: true,
        message: "Product fetched successfully!",
        addproduct,
      });
    } else {
      res.status(404).json({
        status: 404,
        success: false,
        message: "Product not found",
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Server error",
    });
  }
};
exports.PetName = async (req, res) => {
  try {
    const { title } = req.params; // Extract the title from URL parameters

    console.log("Received Title: ", title); // Log received title for debugging

    // Define the valid category types
    const validCategories = [
      "Dog",
      "Cat",
      "SmallPets",
      "Bird",
      "Fish",
      "Reptiles",
    ];

    // Check if the title corresponds to one of the valid categories
    const capitalizedTitle = title.charAt(0).toUpperCase() + title.slice(1); // Capitalize the title
    if (!validCategories.includes(capitalizedTitle)) {
      console.error(`Invalid category: ${capitalizedTitle}`); // Log invalid category
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Invalid category type provided in the title.",
      });
    }

    console.log("Valid category: ", capitalizedTitle); // Log valid category

    // Create the query object to filter by the category type (e.g., Dogs: true)
    const query = { [capitalizedTitle]: true };
    console.log("Query being used: ", query); // Log query for debugging

    // Fetch products based on the query
    const petName = await AddProduct.find(query).sort({ createdAt: -1 });

    if (petName.length > 0) {
      res.json({
        status: 200,
        success: true,
        message: "Products fetched successfully!",
        petName,
      });
    } else {
      res.status(404).json({
        status: 404,
        success: false,
        message: "No products found for the specified category.",
      });
    }
  } catch (err) {
    console.error("Server Error: ", err); // Log error for debugging
    res.status(500).json({
      status: 500,
      success: false,
      message: "Server error",
    });
  }
};

exports.PetSupplies = async (req, res) => {
  try {
    const { title } = req.params; // Extract the title from URL parameters
    const { categoryType } = req.query; // Extract the categoryType from query parameters

    // console.log("Received Title: ", title);  // Log received title for debugging
    // console.log("Received Category Type: ", categoryType);  // Log received categoryType for debugging

    // Define the valid categories for title (e.g., Dogs, Cats, etc.)
    const validCategories = [
      "Dog",
      "Cat",
      "SmallPets",
      "Bird",
      "Fish",
      "Reptiles",
    ];

    // Capitalize the title for consistent matching
    const capitalizedTitle = title.charAt(0).toUpperCase() + title.slice(1); // Capitalize the first letter of title

    // Check if the title corresponds to one of the valid categories
    if (!validCategories.includes(capitalizedTitle)) {
      console.error(`Invalid category: ${capitalizedTitle}`); // Log invalid category
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Invalid category type provided in the title.",
      });
    }

    console.log("Valid category: ", capitalizedTitle); // Log valid category

    // Create the query object to filter by the category type (e.g., Dogs: true)
    const query = { [capitalizedTitle]: true };

    // If categoryType is provided, filter by it (e.g., bed, food, etc.)
    if (categoryType) {
      query.categoryType = categoryType; // Dynamically filter by categoryType in the query
    }

    console.log("Query being used: ", query); // Log query for debugging

    // Fetch products based on the query
    const petSupplies = await AddProduct.find(query).sort({ createdAt: -1 });

    if (petSupplies.length > 0) {
      res.json({
        status: 200,
        success: true,
        message: "Products fetched successfully!",
        petSupplies,
      });
    } else {
      res.status(404).json({
        status: 404,
        success: false,
        message: "No products found for the specified category and type.",
      });
    }
  } catch (err) {
    console.error("Server Error: ", err); // Log error for debugging
    res.status(500).json({
      status: 500,
      success: false,
      message: "Server error",
    });
  }
};

exports.getProductsByCategory = async (req, res) => {
  try {
    // Extract 'category' from the request query parameters
    const { categoryType } = req.query; // Get category from the URL query

    // Initialize the query object with the 'Dogs' condition
    const query = { Dog: true };

    // If category is provided, add it to the query
    if (categoryType) {
      query.categoryType = categoryType; // Assuming 'category' is the field in your DB
    }

    // Fetch products based on the query object (with or without the category condition)
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error fetching data",
    });
  }
};
exports.parentSupplies = async (req, res) => {
  try {
    // Extract 'categoryType' from the request query parameters
    const { categoryType } = req.query;

    // Initialize the query object
    const query = {};

    // Add the 'categoryType' condition if it's provided
    if (categoryType) {
      query.categoryType = categoryType; // This assumes 'categoryType' exists in your DB schema
    }

    // Fetch products based on the query object
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category fetched successfully!",
      addproduct,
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

exports.dogsubcategory = async (req, res) => {
  try {
    // Extract 'dogsubcategory' from the request query parameters
    const { dogsubcategory } = req.query;
    console.log(
      "🚀 ~ exports.dogsubcategory= ~ dogsubcategory:",
      dogsubcategory
    );

    // Validate if 'dogsubcategory' is provided
    if (!dogsubcategory) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "dogsubcategory parameter is required",
      });
    }

    // Trim the dogsubcategory value to avoid extra spaces and replace dashes with spaces
    const sanitizedSubcategory = dogsubcategory.trim().replace(/-/g, " ");
    console.log(
      "🚀 ~ exports.dogsubcategory= ~ sanitizedSubcategory:",
      sanitizedSubcategory
    );

    // You could add a further validation step here if needed to ensure this is a valid subcategory
    if (sanitizedSubcategory === "") {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "dogsubcategory cannot be an empty string",
      });
    }

    // Build the query object for the database
    const query = {
      $or: [
        { dogsubcategory: sanitizedSubcategory },
        { catsubcategory: sanitizedSubcategory },
      ],
    };
    // Fetch products based on the query object and sort by creation date in descending order
    const products = await AddProduct.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    return res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      products, // Array of products based on the subcategory
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    return res.status(500).json({
      status: 500,
      success: false,
      message: "Error fetching data",
    });
  }
};

exports.getProductsByCategorycat = async (req, res) => {
  try {
    // Extract 'category' from the request query parameters
    const { categoryType } = req.query; // Get category from the URL query

    // Initialize the query object with the 'Dogs' condition
    const query = { Cats: true };

    // If category is provided, add it to the query
    if (categoryType) {
      query.categoryType = categoryType; // Assuming 'category' is the field in your DB
    }

    // Fetch products based on the query object (with or without the category condition)
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error fetching data",
    });
  }
};
exports.DogTrue = async (req, res) => {
  try {
    // Extract 'category' from the request query parameters

    // Initialize the query object with the 'Dogs' condition
    const query = { dogs: true };

    // If category is provided, add it to the query

    // Fetch products based on the query object (with or without the category condition)
    const dogtrue = await AddProduct.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      dogtrue,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error fetching data",
    });
  }
};
exports.FactureProducts = async (req, res) => {
  try {
    const query = { factureProducts: true };

    // const query={}
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
  }
};
exports.TopDeals = async (req, res) => {
  try {
    const query = { TopDeals: true };

    // const query={}
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
  }
};
exports.TopProducts = async (req, res) => {
  try {
    const query = { TopProducts: true };

    // const query={}
    const addproduct = await AddProduct.find(query).sort({ createdAt: -1 });
    res.json({
      status: 200,
      success: true,
      message: "Category Fetched Successfully!",
      addproduct,
    });
  } catch (err) {
    console.log(err);
  }
};
exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const addproduct = await AddProduct.findOneAndDelete({ _id: id });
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

exports.search = async (req, res) => {
  try {
    const searchQuery = req.query.query.trim().toLowerCase();
    console.log(searchQuery);

    const products = await AddProduct.find({});

    if (!products || products.length === 0) {
      return res.json({
        message: "No products found for this query",
      });
    }

    const fuseOptions = {
      keys: ["title", "categoryType", "catsubcategory", "dogsubcategory"],
      threshold: 0.5,
      includeScore: true,
    };

    const fuse = new Fuse(products, fuseOptions);

    const searchResults = fuse.search(searchQuery);

    if (searchResults.length === 0) {
      return res.json({
        message: "No products found for this query",
      });
    }

    const foundProducts = searchResults.map((result) => result.item);

    return res.json({
      message: `${foundProducts.length} products found for this query`,
      products: foundProducts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};
exports.relatedProducts = async (req, res) => {
  try {
    console.log();
    const { categoryType, title } = req.query;
    console.log(categoryType, title);

    const keywords = title.split(" ").map((word) => word.toLowerCase());

    const relatedProducts = await AddProduct.find({
      categoryType,
      title: { $regex: new RegExp(keywords.join("|"), "i") },
    })
      .where("title")
      .ne(title)
      .limit(5);
    console.log(relatedProducts.length);
    if (relatedProducts.length === 0) {
      return res.json({
        message: "No related products found.",
      });
    }

    return res.json({
      message: `${relatedProducts.length} related products found.`,
      products: relatedProducts,
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching related products", error });
  }
};
exports.findProductById = async(req,res)=>{
  try {
    const {_id} = req.params
    console.log(_id)
    const product = await AddProduct.findById(_id)
    if(!product){
      return res.json({
        message:"Product not found!",
        status:404,
        success:false,
      })
    }
      return res.json({
        message:"Product Fetched Successfully!",
        status:200,
        success:true,
        product
      })
  } catch (error) {
    console.log(error.message)
  }
}
