const MetaInfo = require("../model/ProductMetaInfo.model");

exports.store = async (req, res) => {
  try {
    const { productCode } = req.body;
    const findCode = await MetaInfo.findOne({ productCode });
    if (findCode) {
      return res.json({
        message: "",
        status: 404,
        success: false,
      });
    }
    const metInfo = await MetaInfo.create(req.body);
    return res.json({
      message: "Meta-Info Created Successfully!",
      status: 200,
      success: true,
    });
  } catch (error) {
    console.log(error.message);
  }
};
exports.index = async (req, res) => {
  try {
    const metaInfos = await MetaInfo.find().sort({ createdAt: -1 });
    return res.json({
      message: "MetaInfos Fetched Successfully!",
      staus: 200,
      success: true,
      metaInfos,
    });
  } catch (error) {
    console.log(error.message);
  }
};
exports.destroy = async (req, res) => {
  try {
    const {_id}= req.params
    console.log(_id)
    const metaInfo = await MetaInfo.findOneAndDelete({_id})
    return res.json({
      message: "MetaInfo Deleted Successfully!",
      staus: 200,
      success: true,
    });
  } catch (error) {
    console.log(error.message);
  }
};
exports.get = async (req, res) => {
  try {
    const {_id}= req.params
    const metaInfo = await MetaInfo.findOne({_id})
    if(!metaInfo){
        return res.json({
            message: "MetaInfo not found!",
            staus: 400,
            success: false,
          });
    }
    return res.json({
      message: "MetaInfo fetched Successfully!",
      staus: 200,
      success: true,
      metaInfo
    });
  } catch (error) {
    console.log(error.message);
  }
};
exports.update = async (req, res) => {
  try {
    const {_id}= req.params
    const metaInfo = await MetaInfo.findByIdAndUpdate(_id, req.body, { new: true });
    console.log(metaInfo)
    return res.json({
      message: "MetaInfo Updated Successfully!",
      staus: 200,
      success: true,
      metaInfo
    });
  } catch (error) {
    console.log(error.message);
  }
};
exports.getByProductCode  = async (req, res) => {
  try {
    // Extract 'categoryType' from the request query parameters
    const { productcode } = req.query;
    // Initialize the query object
    const query = {};

    // Add the 'categoryType' condition if it's provided
    if (productcode) {
      query.productCode = productcode; // This assumes 'categoryType' exists in your DB schema
    }

    // Fetch products based on the query object
    const metaInfo = await MetaInfo.find(query).sort({ createdAt: -1 });

    // Return the response with the fetched products
    res.json({
      status: 200,
      success: true,
      message: "MetaInfo fetched successfully!",
      metaInfo,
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