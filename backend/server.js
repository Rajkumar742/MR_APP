const express=require("express")
const db=require("./db")
const cors=require("cors")
const app=express();
app.use(express.json())
app.use(cors())

app.use("/api/doctors",require("./Routers/doctors"))
app.use("/api/",require("./Routers/users"))

app.use("/api",require("./Routers/sample"))
app.use("/api/achivements",require("./Routers/user_achivements"))
app.use("/api",require("./Routers/dcr"))
app.use("/api/about_doctor", require("./Routers/about_doctors"));
app.use("/api/contact",require("./Routers/contactus"))

app.listen(3000,()=>{
    console.log("server started");
    
})
