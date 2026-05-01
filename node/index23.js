const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index2", {
        name: "krish",
        course: "DSA",
        skills: ["html", "css", "javascript"]
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
