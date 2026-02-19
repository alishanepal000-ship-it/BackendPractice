// nepalalisha09_db_user
// 91tjiH1EBc8ba6Qw

const mongoose = require("mongoose");
const DB_URL = "mongodb+srv://nepalalisha09_db_user:91tjiH1EBc8ba6Qw@cluster0.swj7az7.mongodb.net/test"


const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log("Database is connected");
    } catch (error) {
        console.log(`Database connection error is ${error}`);

    }
}

module.exports = connectToDatabase;