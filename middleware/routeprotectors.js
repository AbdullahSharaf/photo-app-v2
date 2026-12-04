const { SuccessPrint, errorPrint } = require("../helpers/debug/debugprinters");
const routeProtectors = {};

routeProtectors.userIsLoggedIn = function (req, res, next){
    if(req.session.username){
        SuccessPrint('User is Logged In!');
        next();
    }
    else{
        errorPrint("User is Not Logged In!");
        req.flash('error', 'To Create a Post You Must Log In First!');
        req.session.save(() => {res.redirect('/login')});
    }
}
module.exports = routeProtectors;
