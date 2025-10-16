if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}
   
    
    const express = require("express");
    const app = express();
    const mongoose = require("mongoose");
    const Listing = require("./models/listing.js");
    const path = require("path");
    const methodOverride = require("method-override");
    const ejsMate = require("ejs-mate");
    const wrapAsync = require("./utils/wrapasync.js");
    const ExpressError =require("./utils/ExpressError.js");
    const {listingSchema} = require("./schema.js");
    const {reviewSchema} = require("./schema.js");
    const Review = require("./models/reviews.js");
    const session = require("express-session");
    const MongoStore = require('connect-mongo');
    const flash = require("connect-flash");
    const passport = require("passport");
    const LocalStratergy=require("passport-local");
    const User = require("./models/user.js");

    
    const dburl=process.env.ATLAS_DB_URL;

    
const store = MongoStore.create({
   mongoUrl: dburl,
   crypto: {
      secret: process.env.SECRET,
   },
   touchAfter: 24 * 3600,
});

store.on("error",()=>{
    console.log("ERROR in mongo store", err);
})


    const sessionOptions = {
        store,  
        secret:process.env.SECRET,
        resave: false,
        saveUninitialized:true,
        cookie:{
            expires: Date.now() +1000*60*60*24*7,
            maxAge:1000*60*60*24*7,
            httpOnly:true
        }
    };

    app.use(session(sessionOptions));
    app.use(flash());      

    app.use(passport.initialize());
    app.use(passport.session());
    passport.use(new LocalStratergy(User.authenticate()));

    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());


    const listingrouter = require("./routes/listing.js");
    const reviewsrouter = require("./routes/reviews.js");
    const userrouter = require("./routes/user.js");



    app.set("view engine","ejs");
    app.set("views",path.join(__dirname,"views"));
    app.use(express.urlencoded({extended:true}));
    app.use(methodOverride("_method"));
    app.engine("ejs",ejsMate);
    app.use(express.static(path.join(__dirname,"/public")))


       


   

    main().then(()=>{
        console.log("connected to db");
    }).catch(err=>{
        console.log(err);
    });

    async function main(){
        await mongoose.connect(dburl);
    }

    app.get("/",(req,res)=>{
        res.send("its working properly");
    });

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error'); // Add this line
    res.locals.currUser=req.user;
    next();
});


    app.use("/listing",listingrouter);
    app.use("/listing/:id/reviews",reviewsrouter);
    app.use("/",userrouter);
    



app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
}); 
    app.use((err,req,res,next)=>{
        let{statusCode=500,message="something went wrong!"}=err;
        res.render("error.ejs",{message});
        
        // res.status(statusCode).send(message);
    });

    app.listen(8080,()=>{
        console.log("listening on port 8080");
    });