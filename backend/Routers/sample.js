const express= require("express")
const router=express.Router();
router.get("/sample",(req,res)=>{
    res.send("hello sample text!...")
})

module.exports=router;