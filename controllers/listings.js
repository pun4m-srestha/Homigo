const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync.js");
const listingSchema = require("../schema.js").listingSchema;
const ExpressError = require("../utils/ExpressError.js");
const geocode = require("../utils/geocode");

module.exports.index = async (req, res) => {
  
    const allListings = await Listing.find({});
    req.flash("success", "Successfully viewed all listings!");
    res.render("listings/index.ejs", { allListings });
 
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  
    const { id } = req.params;
    const listing = await Listing.findById(id)
    .populate(
      { path: "reviews", 
        populate: { 
          path: "author",
        },
         }
    )
    .populate("owner");
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }
    console.log(listing);
    console.log(listing.owner);
    req.flash("success", "Successfully viewed the listing!");
    res.render("listings/show.ejs", { listing });
  
};

module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;

  console.log(url, filename);
  req.body.listing.image = { url, filename };
 let result = listingSchema.validate(req.body);
  
  console.log(req.body);
  console.log(result);

  if(result.error){
    throw new ExpressError(400, "result.error");
  } else {
   
    const newListing = new Listing(req.body.listing);
   console.log(req.user);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };


// Create the full location string
const fullLocation = `${newListing.location}, ${newListing.country}`;

// Get coordinates from Nominatim
const geometry = await geocode(fullLocation);

// Save geometry if found
if (geometry) {
    newListing.geometry = geometry;
}
    
    
    await newListing.save();
    req.flash("success", "Successfully added a new listing!");
    res.redirect("/listings");
 
}};

module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_300,h_200,c_fill");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    
  
  //console.log(req.body);
    
    await listing.save();
  }
    req.flash("success", "Successfully updated the listing!");
    res.redirect(`/listings/${id}`);
 
};

module.exports.deleteListing = async (req, res) => {
  
    const { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
      return res.redirect("/listings");
    }
    req.flash("success", "Successfully deleted the listing!");
    res.redirect("/listings");
  
};