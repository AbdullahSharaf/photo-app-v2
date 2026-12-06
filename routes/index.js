var express = require('express');
var router = express.Router();
var isLoggedIn = require('../middleware/routeprotectors').userIsLoggedIn;
const {getRecentPosts, getPostById, getCommentsByPostId} = require('../middleware/postsmiddleware');
var db = require('../config/database');

router.get('/', getRecentPosts, function (req, res, next) {
  res.render('index', { tittle: "Photo App" });
});

router.get('/login' , function (req, res, next) {
  res.render('login', { tittle: "Log In" });
});
router.get('/posts/login', function (req, res, next) {
  res.render('login', { tittle: "Log In" });
});

router.get('/registration', function (req, res, next) {
  res.render('registration', { tittle: "Registratione" });
});
router.get('/posts/registration', function (req, res, next) {
  res.render('registration', { tittle: "Log In" });
});

router.get('/imagepost', function (req, res, next) {
  res.render('imagepost', { tittle: "Image Post" });
});

router.use('/postimage', isLoggedIn);
router.get('/postimage', function (req, res, next) {
  res.render('postimage', { tittle: "Post Image" });
});
router.get('/posts/postimage', function (req, res, next) {
  res.render('postimage', { tittle: "Log In" });
});

router.get('/posts/:id(\\d+)', getPostById, getCommentsByPostId, (req, res, next) => {
  res.render('imagepost', { tittle: `Post ${req.params.id}`});
});


module.exports = router;
