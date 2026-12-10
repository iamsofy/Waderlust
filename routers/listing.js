const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapasync");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");
const listingController = require("../controller/listing.js");
const multer = require('multer');
const{storage}=require("../cloudConfig.js")
const upload = multer({storage });

// index and post route create listng
router.route("/").get(wrapAsync(listingController.index))
.post(
  isLoggedIn,
   upload.single('listing[image]'),
  validatelisting,
  wrapAsync(listingController.createListings),
);

// new route

router.get("/new", isLoggedIn, listingController.renderNewform);

// show  update and delete listings

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListings))
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validatelisting,
    wrapAsync(listingController.updateListings),
  );

// //index.route
// router.get("/", wrapAsync(listingController.index));

//EDIT ROUTE
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditform),
);

// crate route post request

// router.post(
//   "/",
//   isLoggedIn,
//   validatelisting,
//   wrapAsync(listingController.createListings),
// );

// show route

// router.get("/:id", wrapAsync(listingController.showListing));

//update route
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validatelisting,
//   wrapAsync(listingController.updateListings),
// );

//delete route

// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.destroyListings),
// );

module.exports = router;
