const Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema } = require("./schema.js");
const {reviewSchema} = require("./schema.js");

module.exports.isLoggedIn=(req,res,next)=>{
  if(!req.isAuthenticated()){
    req.session.redirectUrl=req.originalUrl;
    req.flash("error","you must be logged in to add listing ");
    return res.redirect("/login");
  };
  next();
};

module.exports.saveRedirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;

  }
  next();
}


module.exports.isOwner= async (req, res, next)=>{
  const { id } = req.params;
  let listing = await Listing.findById(id);
  if (! listing.owner._id.equals(res.locals.currUser._id)){
    req.flash("error","you dont have access to edit.");
    return res.redirect(`/listing/${id}`);
  }
  next();
};


module.exports.validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const errmsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errmsg);
  } else {
    next();
  }
};

    module.exports.ValidateReview=(req,res,next)=>{
         let {error} = reviewSchema.validate(req.body);
        if(error){
            let errmsg = error.details.map((el)=> el.message).join(",");
            throw new ExpressError(400,errmsg)
        }else{
            next();
        }
    };
