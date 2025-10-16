const express= require ("express");
const router = express.Router({mergeParams:true});
    const wrapAsync = require("../utils/wrapasync.js");
const ExpressError =require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");

const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,ValidateReview}= require ("../middleware.js")
const reviewController = require("../controllers/reviews.js");



//review rout
    router.post("/",ValidateReview, isLoggedIn,wrapAsync(reviewController.createReview));

//delete review
router.delete("/:reviewid",isLoggedIn,wrapAsync(reviewController.deleteReview));
module.exports=router;