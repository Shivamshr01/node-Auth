const mongoose = require('mongoose');
const connectToDB = async ()=>{
    try {
        await mongoose.connect(process.env.mongoose_URI);
  console.log("Database connection sucessfull");
    } catch (error) {
        console.log("Database connection failed :",error.message)
        
    }
}

module.exports = connectToDB;