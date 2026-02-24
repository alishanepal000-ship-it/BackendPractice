console.log("Hello World")

//Today we will study about MVC clean architecture and publish to github (MVC= Model View COntroller)
//At first we learn about userside...!

const express = require("express");
const connectToDatabase = require("./db/db");
const dotenv =require("dotenv");
dotenv.config();
const app = express();
app.use(express.json());

connectToDatabase();

app.use("/api/auth", require("./routes/userRoutes"))

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("Alisha Nepal")
})

console.log("hello world")