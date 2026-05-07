const express = require("express");
const app = express();
const path = require("path");
const port = process.env.PORT || 8080;

app.set("view engine", "ejs");     //express ko bata rhe hai ki EJS file use hoga
app.set("views", path.join(__dirname, "views"));   //views folder ka path set krte hai
app.use(express.static(path.join(__dirname, "public")));   //public folder ka path set krte hai
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get("/home", (req, res) => {
    res.render("index");
})

app.get("/about", (req, res) => {
    res.render("about");
})

// app.get("/register", (req, res) => {
//     res.render("register");
// })

app.get("/contact", (req, res) => {
    res.render("contact.ejs");
})

app.get("/facilities", (req, res) => {
    res.render("facilities.ejs");
})


app.listen(port, () => {
    console.log(`listening on port : ${port}`);
})