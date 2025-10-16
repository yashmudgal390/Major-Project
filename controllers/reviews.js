const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js")

module.exports.createReview = async (req,res)=>{
        let listing =await Listing.findById(req.params.id);
        let newreview = new Review(req.body.review);
        newreview.author=req.user._id;
        listing.reviews.push(newreview);    
        await newreview.save();
        await listing.save();
        console.log("new review added");
        res.redirect(`/listing/${listing._id}`);

    };
    module.exports.deleteReview = async(req,res)=>{
        let{id,reviewid}=req.params;
        await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
        await Review.findByIdAndDelete(reviewid);
        res.redirect(`/listing/${id}`);
    };