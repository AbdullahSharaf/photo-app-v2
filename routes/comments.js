var express = require('express');
var router = express.Router();
const { SuccessPrint, errorPrint } = require("../helpers/debug/debugprinters");
const { create } = require('../models/comments');

router.post('/create', (req, res, next) => {
    if (!req.session.username) {
        errorPrint('User Must Be Logged In To Comment');
        res.json({
            code: -1,
            status: "danger",
            message: "User Must Be Logged In To Comment"
        });
    } else {
        let { comment, postId } = req.body;
        let username = req.session.username;
        let userId = req.session.userId; 
        create(userId, postId, comment)
            .then((wasSuccessful) => {
                if (wasSuccessful !== -1) {
                    SuccessPrint(`Comment Created For ${username}`);
                    res.json({
                        code: 1,
                        status: "success",
                        message: "Comment Created",
                        comment: comment,
                        username: username
                    })

                } else {
                    errorPrint('Comment Was Not Created');
                    res.json({
                        code: -1,
                        status: "danger",
                        status: "Comment Was Not Created"
                    })
                }
            }).catch((err) => next(err));

    }

})

module.exports = router;