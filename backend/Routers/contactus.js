const express = require("express");
const db = require("../db");

const router = express.Router();

// Get All Messages
router.get("/", (req, res) => {
  db.query("SELECT * FROM contact_us", (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.status(200).json(result);
  });
});

// Add Message
router.post("/add", (req, res) => {
  const { name, email, subject, message } = req.body;

  db.query(
    "INSERT INTO contact_us(name,email,subject,message) VALUES(?,?,?,?)",
    [name, email, subject, message],
    (err, result) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.status(201).json({
        message: "Message Sent Successfully",
      });
    }
  );
});

module.exports = router;