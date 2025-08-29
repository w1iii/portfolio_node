import express from "express";
import bodyParser from "body-parser";

const app = express();
const port=3000;

  app.use(express.static('public'));

  app.set('view engine', 'ejs'); 


app.get("/", (req,res) =>{
    res.render("index");
});

app.get("/projects", (req,res) =>{
    res.render("projects");
});


app.get("/info", (req,res) =>{
    res.render("info");
});


app.get("/contact", (req,res) =>{
    res.render("contact");
});


app.listen(port, (req,res)=>{
    console.log(port);
})