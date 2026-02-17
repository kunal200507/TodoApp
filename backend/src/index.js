import { configDotenv } from "dotenv";
import app from "./app.js";

configDotenv(
    {
        path:"./.env",
    }
)
import databaseConnection from "./database/databaseConnection.js";

databaseConnection()
.then(()=>{
    app.listen(process.env.PORT||3000,()=>{
        console.log(`the app is listening on ${process.env.PORT||3000}`)
    })
})
.catch((error)=>{
    console.log(`DB CONNECTION FAILED ERROR ${error}`)
})