const express = require("express");
const mongoose = require("mongoose");
const pug = require("pug");
const path = require('path');
const { read } = require("fs");


const app = express();
app.use(express.json());
app.set("views",path.join(__dirname,"views")); //views path to access
app.set("view engine","pug"); //setting view engine as pug


//connection to database(MONGODB)
let b = mongoose.connect("mongodb://localhost:27017/devopscse");
b.then(() => console.log("CONNECTION SUCCESS"));
b.catch((err) => console.log(err));

//schema
let marksSchema = new mongoose.Schema(
  {
    _id: Number,
    name: String,
    branch: String,
    college : String,
    marks: Number,
  },
  { versionKey: false }
);

//modal
let marksmodel = new mongoose.model("markscse",marksSchema, "devopsmarks");

app.post("/data", (req, res) => {
  let data = {
    _id: req.body._id,
    name: req.body.name,
    branch: req.body.branch,
    college: req.body.college,
    marks: req.body.marks,
  };

  const m = new marksmodel(data);
  m.save().then(() => res.send("SUCCESS"));
});

app.get("/pugdisplay", (req, res) => {
    let b = marksmodel.find(); //data from database store in b
    b.then((data) => res.render("sample.pug",{data})); //data in data send to sample.pug
});

app.get("/pugdisplay/sort",(req,res)=>{
    let b = marksmodel.find().sort({marks : -1}).limit(3);
    b.then((data) => res.render("sample.pug",{data}));
});



app.listen(3000, () => {
  console.log("SERVER SUCCESS");
});