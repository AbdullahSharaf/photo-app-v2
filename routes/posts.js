var express = require('express');
var router = express.Router();
const { SuccessPrint, errorPrint } = require("../helpers/debug/debugprinters");
var sharp = require('sharp');
var multer = require('multer');
var crypto = require('crypto');
var PostModel= require('../models/Posts');
var PostError = require('../helpers/error/PostError');

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/images/uploads")
    },
    filename: function (req, file, cb) {
        let fileExt = file.mimetype.split('/')[1];
        let randomName = crypto.randomBytes(22).toString('hex');
        cb(null, `${randomName}.${fileExt}`);
    }
});

var uploader = multer({ storage: storage,
    //SERVER SIDE VALIDATION, source:w3school
    fileFilter: (req, file, cb) => {
        if (file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/jpg") {
          cb(null, true);
        } else {
          cb(null, false);
          return cb(new Error('Please upload .png, .jpg and .jpeg format files only'));
        }
      }
 });

router.post('/createPost', uploader.single('uploadImage'), (req, res, next) => {
    let fileUpload = req.file.path;
    let fileAsThumbnail = `thumbnail-${req.file.filename}`;
    let destinationOfThumbnail = req.file.destination + '/' + fileAsThumbnail;
    let title = req.body.title;
    let description = req.body.description;
    let fk_userId = req.session.userId;
    let policy = req.body.usepolicy;
    
    //SSV
    let validateError = []
    if (title.length <=0){
        errorPrint("Validation Error");
        validateError.push('')}
    if (description.length<=0){
        errorPrint("Validation Error");
        validateError.push('')
    } 
    if (policy= false){
        errorPrint("Validation Error");
        validateError.push('')
    } 
    if (validateError.length > 0) {
        req.flash('error', 'Please fill out all boxes');
        req.session.save(() => { res.redirect('/postimage') });
    }
    
    else{

    sharp(fileUpload)
        .resize(200)
        .toFile(destinationOfThumbnail)
        .then(() => {
            return PostModel.create (title, description, fileUpload, destinationOfThumbnail, fk_userId);
        })
        .then((postWasCreated) => {
            if (postWasCreated) {
                req.flash('success', "Post Was Successfully Uploaded!");
                res.redirect('/');
            } else {
                throw new PostError('Post Was Not Created!', '/postImage', 200);

            }
        })
        .catch((err) => {
            if (err instanceof PostError) {
                errorPrint(err.getMessage());
                req.flash('error', err.getMessage());
                res.status(err.getStatus());
                res.redirect(err.getRedirectURL());
            } else {
                next(err);
            }
        })
    }
});

router.get('/search', async (req, res, next) => {
    try{
    let searchTerm = req.query.search;
    if (!searchTerm) {
        res.send({
            
            message: 'Search term not provided',
            results: []
        });
    } else {
        let results = await PostModel.search (searchTerm);
        if (results.length) {
            res.send({
                
                message: `${results.length} results found`,
                results: results
            });
        } else {
            let results = await PostModel.getNRecentPosts (8);
            res.send({
                message: '8 recent posts are displayed, no match found for search',
                results: results
            });
        }
    }
}catch(err){
    next(err);
}
});

module.exports = router;