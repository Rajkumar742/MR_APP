const express=require("express")
const db=require("../db")
const router= express.Router();

router.get("/user_achivemnts",(req,res)=>{
    db.query("select * from achievements",(err,result)=>{
        if(err){
            return console.log(err);
            
        }
        res.status(200).json(result)
        
    })
})
module.exports=router;