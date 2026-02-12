console.log("Hello World")

//Today we will study about MVC clean architecture and publish to github (MVC= Model View COntroller)
//At first we learn about userside...!

const express = require("express");
const app = express();

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("Alisha Nepal")
})

console.log("hello world")