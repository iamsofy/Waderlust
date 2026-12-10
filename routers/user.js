const express = require("express");
const wrapasync = require("../utils/wrapasync");
const router = express.Router();

const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const usersController=require("../controller/user.js")

//signup form and signup post
router.route("/signup")
.get( usersController.renderSignupform)
.post(
  wrapasync(usersController.signup),
);

// // signup form get
// router.get("/signup", usersController.renderSignupform);


// // post signup
// router.post(
//   "/signup",
//   wrapasync(usersController.signup),
// );


// login form and login 
router.route("/login")
.get(usersController.renderLoginform )
.post(
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  usersController.login
);


// // login form get
// router.get("/login",usersController.renderLoginform );


// // login post
// router.post(
//   "/login",
//   saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   usersController.login
// );  




// logout
router.get("/logout", usersController.logout );


module.exports = router;
