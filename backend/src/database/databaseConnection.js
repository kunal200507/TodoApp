import mongoose from "mongoose";
async function databaseConnection(){
    try {
        const dbResponce=await mongoose.connect(`${process.env.MONGODB_URL}/TodoBackend`)
        console.log(`DB CONNECTED SUCCESFULLY: ${dbResponce.connection.host}`)
    } catch (error) {
        console.log(`DB CONNECTION FAILED: ${error}`)
        process.exit('1');
    }
}
//this function is to connect backend with database 
export default databaseConnection