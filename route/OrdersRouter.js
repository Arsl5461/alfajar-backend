const express=require("express")
const router=express.Router();
const controller=require("../controller/Orders.controller")

router.post("/",controller.storeee)
router.get("/",controller.index)
router.post('/payment-intent', controller.payment);
router.post('/create-checkout-session', controller.checkout);
router.get('/payment', controller.paymentSuccess);
// router.put("/",controller.orderUpdate)
router.delete("/:id",controller.destroy)
// Assuming this is in your router file
router.put("/:id", controller.updateOrder);


// router.put("/:id", upload.single("petImage"), controller.update);  // Make sure controller.update exists




module.exports=router;