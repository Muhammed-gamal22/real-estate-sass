const express = require('express');
const AppError = require('./utils/appError');
const globalAppError =  require("./controller/errorController")
const authRouter = require("./routes/authRouter");
const app = express();
const cors =require("cors")
app.use(express.json());
app.use((req,res,next) => {
    console.log("Request received:", req.method, req.url);
    next();
});
app.use(cors());
app.use("/auth",authRouter);
app.use((req,res,next)=>{
next(new AppError(`can't find ${req.originalUrl} on this server`,404));
})
app.use(globalAppError)
module.exports = app;