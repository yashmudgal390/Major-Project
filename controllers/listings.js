const Listing = require("../models/listing.js");

module.exports.index=async (req, res) => {
  const alllisting = await Listing.find({});
  res.render("listing/index.ejs", { alllisting });
};
module.exports.renderNewForm=(req, res) => {

  res.render("listing/new.ejs");
};

module.exports.showListing =async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}})
  .populate("owner");
  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listing");
  }
  res.render("listing/show.ejs", { listing });
};

module.exports.createListing =async (req, res) => {
  let url = req.file.path;
  let filename= req.file.filename;
  const newlisting = new Listing(req.body.listing);
  newlisting.owner=req.user._id;
  newlisting.image={url,filename};
  await newlisting.save();
  req.flash("success", "New Listing Created");
  res.redirect("/listing");
};

module.exports.editForm =async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listing");
  }
  res.render("listing/edit.ejs", { listing });
};
module.exports.updateListing = async (req, res) => {

  const { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
if(typeof req.file !=="undefined"){
  let url = req.file.path;
  let filename= req.file.filename;
  listing.image={url,filename};
  await listing.save(); 
}
  req.flash("success", "Listing Updated");

  res.redirect("/listing");
};
module.exports.deleteListing=async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing deleted");
  res.redirect("/listing");
};