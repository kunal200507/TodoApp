import express from 'express'
import cookie from 'cookie-parser'
import cors from 'cors'

const app = express()

app.use(cors(//for cross origin interaction
    {
        origin:process.env.CORS,
    }
))
app.use(express.json({limit:"16kb"}))//for res.body access limit to limit sending data(only for req)
app.use(express.urlencoded({extended:true,limit:"16kb"}))//for access form data limit same as above and extend for extended data 
app.use(cookie())//for cookies access
app.use(express.static("public"))//for serving files

//router starts here
import userRouter from './routes/user.routes.js'

app.use("/api/v1/user",userRouter)
//this will make url look like 
//http://localhost:3000/api/v1/user/register


export default app