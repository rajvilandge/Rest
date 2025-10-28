const express = require("express");
const app = express();
const port = 3000;

// to add path of views and public folder
const path = require("path");


// copied from uuid npm website
const { v4: uuidv4 } = require('uuid');

// 8. Edit Route
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


// to handle request use middleware
app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));


// 2. Index Route : make content in form of array
let posts = [
        { id : uuidv4(),
          username : "apnacollege",
          content : "Coding playlist website",
        },

        {  id : uuidv4(),
           username : "shradhakhapra",
           content : "Microsoft developer",
        },

        {   id : uuidv4(),
            username : "rajatsharma",
            content :  "techical teacher",
        },
    ]


// 1. to add basic path
app.get("/posts", (req, res) => {
    res.render("index.ejs",{posts});
});


// 3. to create new posts
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let {username, content} = req.body;

    // 6. to get new id for new post
    let id = uuidv4();

    posts.push({id, username, content});
    // res.send("post working well");

    // 4. to redirect new page to all post page
    res.redirect("/posts");
});



// 5. to get post by id
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });  
});


// 7. patch or update the content of post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;

    let post = posts.find((p) => id === p.id);
    post.content = newContent;

    console.log(post);
    // res.send("patch working well");
    res.redirect("/posts");
});


// 8. edit route for form
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
})


// 9. to add delete button
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
})



// to start the server
app.listen(port, () => {
    console.log(`Listening on ${port}`);
});