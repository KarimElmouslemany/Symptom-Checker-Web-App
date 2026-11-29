const express = require("express");
const session = require("express-session");
require("dotenv").config();
const path = require("path");
const app = express(); // creates a server;
app.use(express.json());

const chatbot = require("./AI_server"); // import the ai_server file
const database = require("./databasepg"); // import the database file
const { resolveSoa } = require("dns");
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    unset: "destroy",
    cookie: {
      maxAge:  2 * 60 * 60 * 1000,
    },
    
  }),
);
app.post("/singup", async (req, res) => {
  message = await database.main_database(
    req.body.email,
    req.body.password,
    "creat",
  );
  console.log("this is inside server for singup", message.messageJSON);
  res.json({
    message: message.messageJSON,
    account_created: message.accout_created,
  });
});
app.post("/signin", async (req, res) => {
  let logos = null;
  console.log("this is in the singin server side ", req.body.email);
  console.log("this is from the singin server side ", req.body.password);
  logos = await database.main_database(
    req.body.email,
    req.body.password,
    "get",
  );
  if (logos.checker === false) {
    // we do not create any sessions
    console.log("no session is created");
    console.log("this is session" ,req.session);
  } else {
    console.log("this is logos ", logos);
    req.session.UserID = logos.id;
    UserCookieSession = req.session.UserID;
  }
  res.json({ message: logos.messageJSON, checker: logos.checker });
});
app.get("/auth", async (req, res) => {
  let place_holder = req.session;
  if (Object.hasOwn(place_holder, "UserID")) {
    console.log("UserID exists");
    res.json({ checker: true });
  } else {
    console.log("UserID does not exist ");
    res.json({ checker: false });
  }
});
app.post("/auth_signout", async (req,res)=>{
  if(req.session.UserID != undefined){
     req.session.destroy(function(err){
      if(err){
        console.log("falid to destroy session " , err);
        res.json({checker: false, error_message: err});
      }else{
        res.clearCookie('cookie');
        res.json({checker: true})
      }
     });
  }

 
})
app.use(chatbot); // puts the file into the main server.
app.use(express.static(path.join(__dirname, "Public"))); // serve all HTML, CSS, JS and image files from this project folder
app.listen(process.env.PORT || 3000, () => console.log("Server running")); // starts server at the host server or port  3000 if host server not available
