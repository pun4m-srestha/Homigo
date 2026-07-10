//
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

//require("dotenv").config();
//console.log(process.env.SECRET);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const { MongoStore } = require("connect-mongo");
//const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
//const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
//const {listingSchema,reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");

const Listing = require("./models/listing.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const session  = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const userRouter = require("./routes/user.js");
const User = require("./models/user.js");


//const MONGO_URL = "mongodb://localhost:27017/homigo";
const dbUrl = process.env.ATLASDB_URL;

main()
.then(() => {
  console.log("MongoDB connection established");
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
});

//console.log("DB URL:", dbUrl);
async function main() {
  await mongoose.connect(dbUrl);
  console.log("Connected to MongoDB");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.use((err,req,res, next) => {
res.send("Something went wrong");
});

const secret = process.env.SECRET;

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("ERROR IN MONGO SESSION STORE", err);
});

//session configuration
const sessionOptions = {
  store,
  secret: secret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
};


app.use(session(sessionOptions));
app.use(flash());

//passport configuration
app.use(passport.initialize()); // Initialize Passport.js
app.use(passport.session()); // Use Passport.js session support
passport.use(new LocalStrategy(User.authenticate())); // Use the authenticate method provided by passport-local-mongoose
passport.serializeUser(User.serializeUser()); // Use the serializeUser method provided by passport-local-mongoose
passport.deserializeUser(User.deserializeUser()); // Use the deserializeUser method provided by passport-local-mongoose


app.use((req, res, next) => { // Middleware to set flash messages in res.locals
  res.locals.success = req.flash("success"); 
  res.locals.error = req.flash("error");
  res.locals.currentUser = req.user; // Set the current user in res.locals
  next();
});
  


//app.get("/", (req, res) => {
 // res.send("index");
//});


// Route to create a fake user for testing purposes
app.get("/fakeUser", async (req, res) => {
    try {
        const fakeUser = new User({
            username: "fakeuser",
            email: "fakeuser@example.com",
        });

        const registeredUser = await User.register(fakeUser, "helloworld");

        res.send(registeredUser);
    } catch (err) {
        res.send(err.message);
    }
});

// Variable to store the registered user

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});


// //Index route to display all listings
// app.get("/listings", wrapAsync(async (req, res) => {
  
//     const allListings = await Listing.find();
//     res.render("listings/index.ejs", { allListings });
 
// }));

// //New route to add a new listing (for testing purposes)
// app.get("/listings/new", (req, res) => {
//   res.render("listings/new.ejs");
// });

//Show route to display a single listing by ID
// app.get("/listings/:id", wrapAsync(async (req, res) => {
  
//     const { id } = req.params;
//     const listing = await Listing.findById(id).populate("reviews");
//     if (!listing) {
//       return res.status(404).send("Listing not found");
//     }
//     res.render("listings/show.ejs", { listing });
  
// }));



//Create route to handle form submission for new listing
// app.post("/listings", validateListing, wrapAsync( async (req, res, next) => {
//   let result = listingSchema.validate(req.body);
//   console.log(result);
//   //if(result.error){
//     //throw new ExpressError(400, "result.error");
//   //}
//     const newListing = new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");
 
// })
// );

//Edit route to display the edit form for a listing
// app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
  
//     const { id } = req.params;
//     const listing = await Listing.findById(id);
//     if (!listing) {
//       return res.status(404).send("Listing not found");
//     }
//     res.render("listings/edit.ejs", { listing });
  
// }));

// //update route to handle form submission for editing a listing
// app.put("/listings/:id", validateListing, wrapAsync(async (req, res) => {
//   const { id } = req.params;
//   console.log(req.body);
    
//     await Listing.findByIdAndUpdate(id, { ...req.body.listing});
//     res.redirect(`/listings/${id}`);
 
// }));


//Delete route to remove a listing
// app.delete("/listings/:id", wrapAsync(async (req, res) => {
  
//     const { id } = req.params;
//     const deletedListing = await Listing.findByIdAndDelete(id);

//     if (!deletedListing) {
//       return res.status(404).send("Listing not found");
//     }

//     res.redirect("/listings");
  
// }));

//app.use("/listings", listingRouter);

//REVIEWS
//POST ROUTE

// app.post("/:id/reviews", validateReview, wrapAsync(async (req, res) => {
//   console.log(req.body);
//   const { id } = req.params; //get id ftom url

//   const listing = await Listing.findById(id).populate("reviews");
//   const newReview = new Review(req.body.review);

//   listing.reviews.push(newReview);

//   await newReview.save();
//   await listing.save();

// res.redirect(`/listings/${listing._id}`);

// }));

//DELETE REVIEW
// 

/*
    price: 1200,
    location: "Utopia University",
    country: "USA"
  });
  await sampleListing.save();
  console.log("Sample listing saved to database");
  res.send("Test listing endpoint");
});
*/

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
 let {statusCode = 500 , message = "Something went wrong"} = err;
  
  res.status(statusCode).render("error.ejs", {message});
});

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});

/*app.listen(8080, () => {
  console.log("Server is running on port 8080");
});*/