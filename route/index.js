const express = require("express");
const router = express.Router();
const userRouter = require("./userRouter");
const addProductRouter = require("./AddProductRouter");
const productsgalleryRouter = require("./ProductsgalleryRouter");
const mainProductRouteer = require("./MainProductsRouter")

const sliderRouter = require("./SliderRouter"); // Import the new OrdersRouter
const petcategoryRouter = require("./PetCategoryRouter"); // Import the new OrdersRouter
// const productcategoryRouter = require("./ProductCategoryRouter"); // Import the new OrdersRouter
const subcategoryRouter = require("./SubCategoryRouter"); // Import the new OrdersRouter
const productRouter = require("./ProductRouter"); // Import the new OrdersRouter
const productDetailsRouter = require("./ProductDetailsRouter"); // Import the new OrdersRouter
const ThankyouRouter = require("./ThankyourRoute")

// const petproductcategoryRouter=require("./petproductcategoryRouter")
const ordersRouter=require("./OrdersRouter")
const ProductMetaInfoRouter=require("./ProductMetaInfo.Router")
const ProductCategoryRouter=require("./ProductCategory.router")

router.use("/user", userRouter);
router.use("/addproduct", addProductRouter);
router.use("/productsgallery", productsgalleryRouter);
router.use("/productCategory", ProductCategoryRouter);

router.use("/slider", sliderRouter); // Add the new route for stock_reports
router.use("/petcategory", petcategoryRouter); // Add the new route for stock_reports
// router.use("/productcategory", productcategoryRouter); // Add the new route for stock_reports
router.use("/subcategory", subcategoryRouter); // Add the new route for stock_reports
router.use("/product", productRouter); // Add the new route for stock_reports
router.use("/productdetails", productDetailsRouter); // Add the new route for stock_reports
// router.use("/petproductcategory",petproductcategoryRouter)
router.use("/order",ordersRouter)
router.use("/thankyou",ThankyouRouter)
router.use("/mainproducts",mainProductRouteer)
router.use("/meta-info",ProductMetaInfoRouter)


module.exports = router;