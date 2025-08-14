const mongoose = require("mongoose");

function connectToDb() {
    mongoose
        .connect(process.env.DB_CONNECTION_STRING)
        .then(() => {
            console.log("connected to DB");
        })
        .catch(() => {
            console.log("unable to connect");
        });
}

module.exports = connectToDb;
