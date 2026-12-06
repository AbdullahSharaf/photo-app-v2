const e = require('express');
var express = require('express');
const app = require('../app');
var UserModel = require('../models/Users');

var router = express.Router();
var db = require('../config/database');
var bcrypt = require('bcrypt');
var UserError = require('../helpers/error/UserError');
const { SuccessPrint, errorPrint } = require('../helpers/debug/debugprinters');

router.post('/register', (req, res, next) => {
  let username = req.body.username;
  let email = req.body.email;
  let password = req.body.password;
  let cpassword = req.body.cpassword;
  let usernameRegex = /^[A-Za-z][A-Za-z0-9]+$/;

  //SSV
  if (username === '' || username.length < 3) {
    errorPrint("Validation Error");
    req.flash('error', '(Username must be 3 or more charaters)');
    req.session.save(() => { res.redirect('/registration') });
  }

  if (!username.match(usernameRegex)) {
    errorPrint("Validation Error");
    req.flash('error', '(Username must begain with a character from a-z or A-Z)');
    req.session.save(() => { res.redirect('/registration') });
  }

  if (password.length <= 7) {
    errorPrint("Validation Error");
    req.flash('error', '(Password must be 8 or more characters)');
    req.session.save(() => { res.redirect('/registration') });
  }

  if (password != cpassword) {
    errorPrint("Validation Error");
    req.flash('error', '(Password and Confirm password must match)');
    req.session.save(() => { res.redirect('/registration') });
  }
  if (password.search(/[0-9]/) == -1) {
    errorPrint("Validation Error");
    req.flash('error', '(Password must contain at least 1 number)');
    req.session.save(() => { res.redirect('/registration') });
  }
  if (password.search(/[A-Z]/) == -1) {
    errorPrint("Validation Error");
    req.flash('error', '(Password must contain at least 1 upper case)');
    req.session.save(() => { res.redirect('/registration') });
  }
  if (password.search(/[/*-+!%@#$^&*]/) == -1) {
    errorPrint("Validation Error");
    req.flash('error', '(Password must contain at least 1 speical character)');
    req.session.save(() => { res.redirect('/registration') });
  }

  else {
    UserModel.usernameExists(username)
      .then((userDoesNameExits) => {
        if (userDoesNameExits) {
          throw new UserError(
            "Registration failed: Username already exits",
            "/registration",
            200
          );

        } else {
          return UserModel.emailExists(email);
        }
      })
      .then((emailDoesExist) => {
        if (emailDoesExist) {
          throw new UserError(
            "Registration failed: Username already exits",
            "/registration",
            200
          );

        } else {
          return UserModel.create(username, password, email);
        }
      })
      .then((createUserId) => {
        if (createUserId < 0) {
          throw new UserError(
            "Server Error, user could not be created",
            "/registration",
            500
          );

        } else {
          SuccessPrint("user.js --> User was created");
          req.flash("success", "Account was made!");
          req.session.save(() => { res.redirect('/login') });
        }
      }).catch((err) => {
        errorPrint("user could not be made", err);
        if (err instanceof UserError) {
          errorPrint(err.getMessage());
          req.flash('error', err.getMessage());
          res.status(err.getStatus());
          res.redirect(err.getRedirectURL());
        } else {
          next(err);
        }
      });

  }
  /** 
 * // db.execute('SELECT * FROM users WHERE username=?', [username])
    //   .then(([results, fields]) => {
    //     if (results && results.length == 0) {
    //       return db.execute("SELECT * FROM users WHERE email=?", [email]);
    //     } else {
    //       throw new UserError(
    //         "Registration failed: Username already exits",
    //         "/registration",
    //         200
    //       );
    //     }
    //   })
    //   .then(([results, fields]) => {
    //     if (results && results.length == 0) {
    //       return bcrypt.hash(password,15);
    //     } else {
    //       throw new UserError(
    //         "Registration failed: Username already exits",
    //         "/registration",
    //         200
    //       );
    //     }
    //   })

    //   .then((hashedPassword) => {
    //       let baseSQL = "INSERT INTO users (username, email, password, created) VALUES (?, ?, ?, now());"
    //       return db.execute(baseSQL, [username, email, hashedPassword]);
    //     })

    //   .then(([results, fields]) => {
    //     if (results && results.affectedRows) {
    //       SuccessPrint("user.js --> User was created");
    //       req.flash("success", "Account was made!");
    //       res.redirect('/login');
    //     } else {
    //       throw new UserError(
    //         "Server Error, user could not be created",
    //         "/registration",
    //         500
    //       );
    //     }
    //   })
    //   .catch((err) => {
    //     errorPrint("user could not be made", err);
    //     if (err instanceof UserError) {
    //       errorPrint(err.getMessage());
    //       req.flash('error', err.getMessage());
    //       res.status(err.getStatus());
    //       res.redirect(err.getRedirectURL());
    //     } else {
    //       next(err);
    //     }
    //   });**/
});

router.post('/login', (req, res, next) => {
  let username = req.body.username;
  let password = req.body.password;
  let usernameRegex = /^[A-Za-z][A-Za-z0-9]+$/;
  let errorFound = []

  //SSV
  if (username === '' || username.length < 3) {
    errorPrint("Validation Error");
    errorFound.push('')
  }

  if (!username.match(usernameRegex)) {
    errorPrint("Validation Error");
    errorFound.push('')
  }

  if (password.length <= 7) {
    errorPrint("Validation Error");
    errorFound.push('')
  }

  if (password.search(/[0-9]/) == -1) {
    errorPrint("Validation Error");
    errorFound.push('')
  }
  if (password.search(/[A-Z]/) == -1) {
    errorPrint("Validation Error");
    errorFound.push('')
  }
  if (password.search(/[/*-+!%@#$^&*]/) == -1) {
    errorPrint("Validation Error");
    errorFound.push('')
    
  }
  if (errorFound.length > 0) {
    req.flash('error', 'Invalid username and/ or password!');
    req.session.save(() => { res.redirect('/login') });
  }

  else {

    UserModel.authenticate(username, password)
      .then((loggedUserId) => {
        if (loggedUserId > 0) {
          SuccessPrint(`Use ${username} is logged in`);
          req.session.username = username;
          req.session.userId = loggedUserId;
          res.locals.logged = true;
          req.flash("success", "Successfuly logged in!");
          req.session.save(() => { res.redirect('/') });

        } else {
          throw new UserError("Invalid username and/or password", "/login", 200);
        }
      })
      .catch((err) => {
        errorPrint("User login faild!");
        if (err instanceof UserError) {
          errorPrint(err.getMessage());
          req.flash('error', err.getMessage());
          res.status(err.getStatus());
          res.redirect('/login');
        } else {
          next(err);
        }
      })
  }
})

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      errorPrint("Session couldn't close.");
      next(err);
    } else {
      SuccessPrint("Session successfuly closed.");
      res.clearCookie("csid");
      res.json({ status: "OK", message: "Successfuly logged out" });
    }
  })
});

module.exports = router;

