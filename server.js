const app = require("./app");
const connectToDB = require("./db/db");

connectToDB();

app.listen(3000, () => {
    console.log("server is running on port 3000");
});
