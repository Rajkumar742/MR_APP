const express = require("express");
const db = require("../db");

const router = express.Router();

// Get All Doctors
router.get("/", (req, res) => {
  db.query("SELECT * FROM about_doctor", (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.status(200).json(result);
  });
});

// Add Doctor
router.post("/add", (req, res) => {
  const {
    doctor_name,
    visiting_time,
    buying_products,
    interested_products,
    about_doctor,
  } = req.body;

  db.query(
    `INSERT INTO about_doctor
    (doctor_name, visiting_time, buying_products, interested_products, about_doctor)
    VALUES (?,?,?,?,?)`,
    [
      doctor_name,
      visiting_time,
      buying_products,
      interested_products,
      about_doctor,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.status(201).json({
        message: "Doctor Added Successfully",
      });
    }
  );
});
// update doctor
router.put("/update/:id", (req, res) => {
  const id = req.params.id;

  const {
    doctor_name,
    visiting_time,
    buying_products,
    interested_products,
    about_doctor,
  } = req.body;

  db.query(
    `UPDATE about_doctor
     SET doctor_name=?,
         visiting_time=?,
         buying_products=?,
         interested_products=?,
         about_doctor=?
     WHERE id=?`,
    [
      doctor_name,
      visiting_time,
      buying_products,
      interested_products,
      about_doctor,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.status(200).json({
        message: "Doctor Updated Successfully",
      });
    }
  );
});

//delete doctor

router.delete("/delete/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM about_doctor WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.status(200).json({
        message: "Doctor Deleted Successfully",
      });
    }
  );
});

module.exports = router;