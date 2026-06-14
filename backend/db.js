const mysql=require("mysql2")

const db=mysql.createConnection({
    "host":"localhost",
    "user":"root",
    "password":"12345678",
    "database":"medical_rep_app"
})

db.connect((err)=>{
    if(err){
        return console.log(err);
        
    }
    console.log("mysql connected");
    
})
module.exports=db;