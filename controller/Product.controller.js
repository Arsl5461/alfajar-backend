const Product = require("../model/Product.model")

exports.storeee = async (req, res) => {
  try {
    console.log(req.body);

    req.body.productImage = req?.file?.filename;

    const product = await Product.create(req.body)
    res.json({ status: 200, success: true, message: "Product Category Created Successfully!", product })
  }
  catch (err) {
    console.log(err)
  }

}
exports.index = async (req, res) => {
  try {
    const query = {}
    const products = await Product.find().sort({ createdAt: -1 })
    res.json({ status: 200, success: true, message: "Category Fetched Successfully!", products })
  }
  catch (err) {
    console.log(err)
  }

}
exports.LatestDeals = async (req, res) => {
  try {
    const query = { latestDeals: true };
    const products = await Product.find(query).sort({ createdAt: -1 })
    res.json({ status: 200, success: true, message: "Category Fetched Successfully!", products })
  }
  catch (err) {
    console.log(err)
  }

}
exports.TopProducts = async (req, res) => {
  try {
    const query = { topProducts: true };
    const products = await Product.find(query).sort({ createdAt: -1 })
    res.json({ status: 200, success: true, message: "Category Fetched Successfully!", products })
  }
  catch (err) {
    console.log(err)
  }

}
exports.FactureProducts = async (req, res) => {
  try {
    const query = {factureProducts: true };
    const products = await Product.find(query).sort({ createdAt: -1 })
    res.json({ status: 200, success: true, message: "Category Fetched Successfully!", products })
  }
  catch (err) {
    console.log(err)
  }

}
exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id)
    const product = await Product.findOneAndDelete({ _id: id })
    if (!product) {
      return res.json({ status: 404, success: false, message: "Product not found" })
    }
    res.json({ status: 200, success: true, message: "Product Deleted Successfully!", product })
  }
  catch (err) {
    console.log(err)
  }

}

// Update an existing slider
exports.update = async (req, res) => {
  const { id } = req.params;
  const { title, description, cat, dog, smallpets, fish, enabled, topProducts, factureProducts, latestDeals } = req.body;  // Add enabled to destructuring
  const productImage = req.file ? req.file.filename : null;  // If new file is uploaded, update the filename

  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product category not found",  // Fixed message from "Slider" to "Product category"
      });
    }

    // Update product category properties
    product.title = title || product.title;
    product.description = description || product.description;
    product.cat = cat || product.cat;
    product.smallpets = smallpets || product.smallpets;
    product.fish = fish || product.fish;

    product.dog = dog || product.dog;
    product.topProducts = topProducts || product.topProducts;
    product.factureProducts = factureProducts || product.factureProducts;
    product.latestDeals = latestDeals || product.latestDeals;


    // If 'enabled' is provided in the request body, update it
    if (enabled !== undefined) {
      product.enabled = enabled;  // Update enabled status (true/false)
    }

    if (topProducts !== undefined) {
      product.topProducts = topProducts;  // Update 'topdog' field
    }
    if (factureProducts !== undefined) {
      product.factureProducts = factureProducts;  // Update 'topcat' field
    }
    if (latestDeals !== undefined) {
      product.latestDeals = latestDeals;  // Update 'topcat' field
    }
    // If a new category image is provided, update it
    if (productImage) {
      product.productImage = productImage;
    }

    await product.save();
    res.status(200).json({
      success: true,
      message: "Product category updated successfully!",
      product,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Failed to update product category",  // Fixed message from "Slider" to "Product category"
    });
  }
};
