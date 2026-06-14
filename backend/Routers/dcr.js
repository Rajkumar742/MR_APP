const express=require("express")
const db=require("../db")

const router=express.Router();

router.get("/dcr",(req,res)=>{
   db.query("select * from dcr",(err,result)=>{
    if(err){
        return console.log(err);
        
    }
    res.status(200).json(result)
   })
})

router.post("/add_dcr", (req, res) => {
  const {
    doctor_id,
    doctor_name,
    mr_name,
    visit_date,
    visit_time,
    specialization,
    hospital_name,
    products_discussed,
    remarks,
    next_followup_date,
  } = req.body;

   const query = `
    INSERT INTO dcr (
      doctor_id,
      doctor_name,
      mr_name,
      visit_date,
      visit_time,
      specialization,
      hospital_name,
      products_discussed,
      remarks,
      next_followup_date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
   db.query(
    query,
    [
      doctor_id,
      doctor_name,
      mr_name,
      visit_date,
      visit_time,
      specialization,
      hospital_name,
      products_discussed,
      remarks,
      next_followup_date,
          ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Error adding DCR",
        });
      }

      res.status(201).json({
        message: "DCR Added Successfully",
        id: result.insertId,
      });
    }
  );
});

  



module.exports=router;