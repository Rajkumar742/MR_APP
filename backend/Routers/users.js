const express=require("express")
const db=require("../db")

const router=express.Router();
router.get("/users",(req,res)=>{
    db.query("select * from users",(err,result)=>{
        if(err){
            return console.log(err);
            
        }
        res.status(200).send(result)

    })
})
module.exports=router;