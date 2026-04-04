const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://shivitripathi2511_db_user:PIeYHzThNWTVb5nL@cluster0.eujbujn.mongodb.net/?appName=Cluster0")
  .then(() => {
    console.log("Connection established");
  })
  .catch(() => {
    console.log("No Connection");
  });
