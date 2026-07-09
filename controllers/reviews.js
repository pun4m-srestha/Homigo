const Listing = require("../models/listing.js");
const Review = require("../models/review.js");



module.exports.createReview = async (req, res) => {
  console.log(req.params.id);
  const { id } = req.params; //get id ftom url

  const listing = await Listing.findById(id);
  const newReview = new Review(req.body.review);

  newReview.author = req.user._id;
  listing.reviews.push(newReview);
  console.log(newReview);
  await newReview.save();
  await listing.save();

  req.flash("success", "Successfully added the review!");
  res.redirect(`/listings/${listing._id}`);

};

module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });

    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Successfully deleted the review!");
    res.redirect(`/listings/${id}`);
};