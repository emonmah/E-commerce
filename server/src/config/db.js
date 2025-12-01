const mongoose = require('mongoose')

const URL = process.env.MONGO_DB
const connectDB = async()=>{
    try{
        await mongoose.connect(URL)
        console.log('MONGO Connect')
    }catch(error){
        console.log(error)
    }
}

module.exports = connectDB