//1
const express = require("express");
//2
require("dotenv").config();


//3
const app = express();


//6 confuguration et middleware
app.set("view engine", "ejs");
app.set("views", "./views");
//middleware static files
app.use(express.static("public"));
//middleware personalisee
const disponible=require("./middlewares/disponible");
app.use(disponible);
//-----------------------debut page----------------------------
//7root
//route test
//app.get("/test", (req, res) => {
   // res.end('hello Express');
//});
//route pour home
app.get("/", (req, res) => {
    res.render("home");
});
//route services
app.get("/services", (req, res) => {
    res.render("services");
});

//route contact
app.get("/contact", (req, res) => {
    res.render("contact");
});

//-----------------------fin page----------------------------

//4
const PORT = process.env.PORT ;
//5
app.listen(PORT, (err) => {
    err ?
        console.log(err)
        :console.log(`Server is running on port ${PORT}`);
});