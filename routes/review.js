const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn } = require("../middleware.js");
const { isReviewOwner } = require("../middleware.js");
const { savedRedirectUrl } = require("../middleware.js");
const { isOwner } = require("../middleware.js");
const listingsController = require("../controllers/reviews.js");



const validateReview = (req, res, next) => {
   let {error} = reviewSchema.validate(req.body);
  //console.log(result);
  if(error){
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};


router.route("/")
.post( validateReview, wrapAsync(listingsController.createReview));



//DELETE REVIEW
router.delete("/:reviewId",
  isLoggedIn,
  isReviewOwner,
  wrapAsync(listingsController.deleteReview));

module.exports = router;



