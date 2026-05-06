const exp = require("express");
const app = exp();
const helmet = require("helmet");
const { mongoSanitize,limiter} = require("./middleware/tasks.middleware.js");
const {body,validationResult} = require('express-validator');
const DB = require("./config/db.js");
const Task = require("./models/tasks.models.js");
const taskRoute = require("./routes/tasks.routes.js")


//security middleware 
app.use(helmet());
app.use(mongoSanitize);
app.use(exp.json())

// the limiter should be used in all route
app.use("/tasks",limiter,taskRoute)

const PORT = process.env.PORT || 3000;
const start = async()=>{ 
//to prevent toplevel await errors
    await DB();
    app.listen(PORT,'0.0.0.0',()=>{
   console.log(`server running @ ${PORT}`) 
});
}



app.get("/",async(req,res)=>{
    res.send("connected to Api");
});


start();
