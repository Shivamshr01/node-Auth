require('dotenv').config();
const express = require('express');
const authRouter = require('./routes/routes');
const homeRouter = require('./routes/home-routes');
const adminRouter = require('./routes/admin-routes');
const imageUploadRouter = require('./routes/imageRoutes')
const videoUploadRouter = require('./routes/videoRoutes')

const app = express();
const connectToDB = require("./database/db")

const PORT = process.env.PORT || 3000;
//db connection
connectToDB();

app.use(express.json())
app.use("/api/auth",authRouter);
app.use("/api/home",homeRouter);
app.use("/api/admin",adminRouter);
app.use("/api/image",imageUploadRouter);
app.use("/api/video",videoUploadRouter);


app.get('/',(req,res)=>{
    res.send("Welcome");
});

app.listen(3000,()=>{
    console.log("server is listening to port",PORT);
})