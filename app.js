var express     = require('express');
var path        = require('path');
var cookieParser= require('cookie-parser');
var logger      = require('morgan');
var handlebars  = require ("express-handlebars")
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var postsRouter = require('./routes/posts');
var commentRouter= require('./routes/comments');
var sessions    = require('express-session');
var mysqlSession= require('express-mysql-session')(sessions);
var flash       = require('express-flash');
//var expressValidator =require('express-validator');

const session = require('express-session');

var errorPrint =require('./helpers/debug/debugprinters').errorPrint;
var requestPrint =require('./helpers/debug/debugprinters').requestPrint;

var app = express();


app.engine (
    "hbs", 
    handlebars({
        layoutsDir: path.join(__dirname, "views/layouts"),
        partialsDir: path.join(__dirname, "views/partials"),
        extname: ".hbs",
        defaultLayout: "home",
        helpers: {
            emptyObject: (obj) => {
                return !(obj.constructor === Object && Object.keys(obj).length ==  0);

            }
        }

    })
)

if (!process.env.SESSION_SECRET) throw new Error('Set SESSION_SECRET before starting the app.');
var mysqlSessionStore = new mysqlSession(require('./config/connection'));
app.use(sessions({
    key: "csid",
    secret: process.env.SESSION_SECRET,
    store: mysqlSessionStore,
    resave: false,
    saveUninitialized: false
}));

app.use(flash());
app.set("view engine", "hbs");
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/public",express.static(path.join(__dirname, 'public')));

app.use((req, res, next) =>{
    requestPrint(req.url);
    next();
});

app.use((req,res, next) => {
    if (req.session.username) {
        res.locals.logged = true;
    }
    next();
})

app.use('/', indexRouter);
app.use('/users', usersRouter);
//app.use(expressValidator());
app.use('/posts', postsRouter);
app.use('/comments', commentRouter);

app.use((err, req, res, next)=> {
    console.log(err);
    res.render('error', {err_message: err});
    })
    
app.use((err, req, res, next)=> {
    res.status(500);
    res.send ('something went wrong with db');
})

module.exports = app;
