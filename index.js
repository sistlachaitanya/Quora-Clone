const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require('uuid');
uuidv4();
let port = 8080;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded( { extended: true } ));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

let posts = [
    {
        id : uuidv4(),
        username : "Rama",
        content : "Ramaya Ramabhadraya Ramachandraya Vedhase Raghunathaya Nathaya Sitayahpataye Namah"
    },
    {
        id : uuidv4(),
        username : "Krishna",
        content : "Krishnaya Vasudevaya Haraye Paramatmane Pranatah Kleshsnashaya Govindaya Namo Namah"
    },
    {
        id : uuidv4(),
        username : "Kamakshi",
        content : "Kamari Kamaam Kamalasanastham Kamyapradam Kankanabhushahastam Kanchinivasaam Kanakaprabhasaam Kamakshi Deviim Kalayami Chethee"
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({ id, username, content });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find( (p) => id === p.id);
    res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find( (p) => p.id === id);
    post.content = newContent;
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find( (p) => p.id == id);
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter( (p) => p.id !== id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Listening to port: ${port}`);
});