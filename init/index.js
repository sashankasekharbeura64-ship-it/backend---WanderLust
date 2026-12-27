const mongoose = require("mongoose");
const Listing = require("../models/listing");
const { data } = require("./data");

main().then(()=>{
    console.log("Connection Successful");
}).catch(err=>console.log(err));

async function main(){
    await mongoose.connect('mongodb://localhost:27017/wanderlust');
}

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(data);
    console.log("Data inserted successfully");
};

initDB();