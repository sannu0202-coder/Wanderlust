const ExpressError = require("./utils/expresserror.js");
const Listing = require("./models/listing");
const Review = require("./models/review");
const { listingSchema  } = require("./schema.js");
const { reviewSchema } = require("./schema.js");

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectURL = req.originalUrl;  // store the page user wanted
        req.flash("error", "You must be logged in to create listing!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectURL = (req, res, next) =>{
    if(req.session.redirectURL){
        res.locals.redirectURL = req.session.redirectURL;
    }
    next();
};
module.exports.isOwner = async (req, res, next) =>{
     let { id } = req.params;
 let listing = await Listing.findById(id);
 if(!listing.owner._id.equals(res.locals.currUser._id)) {
req.flash("error", "you are not the owner of this listing ");
res.redirect(`/listings/${id}`);
 }
 next();
};

module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        let errormsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errormsg);
    } else {
        next();
    }
};

module.exports.validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) { 
        let errormsg = error.details.map((el) => el.message).join(",");
       throw new ExpressError(errormsg, 400);
    } else {
        next();
    }
};

module.exports.isReviewAuthor = async (req, res, next) =>{
     let { id,reviewId } = req.params;
 let revie = await Review.findById(reviewId);
 if(!review.owner._id.equals(res.locals.currUser._id)) {
req.flash("error", "review deleted! ");
res.redirect(`/listings/${id}`);
 }
 next();
};
