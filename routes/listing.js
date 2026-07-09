const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const {validateListing } = require("../middleware.js");
const { isLoggedIn } = require("../middleware.js");
const { isOwner } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage: storage });
const { cloudinary } = require("../cloudConfig.js");


/*const validateListing = (req, res, next) => {
   let {error} = listingSchema.validate(req.body);
  //console.log(result);
  if(error){
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};*/


//router.route

router.route("/")
 .get(wrapAsync(listingsController.index))
  .post( 
    isLoggedIn, 
    
    upload.single("listing[image]"),
    wrapAsync(listingsController.createListing))
//.post((req, res, next) => {validateListing,
//res.send(req.body);
 //next();
//});

//.post (req, res, next) => { 
//res.send(req.file);
//});


//new
 router.route("/new")
.get( isLoggedIn, listingsController.renderNewForm);


router.route("/:id")
.get( wrapAsync(listingsController.showListing))
.put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingsController.updateListing))
.delete( isLoggedIn, isOwner, wrapAsync(listingsController.deleteListing));




router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingsController.renderEditForm)
);
//.get(isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm));
//.post( isLoggedIn, isOwner, validateListing, wrapAsync(listingsController.updateListing));
module.exports = router;