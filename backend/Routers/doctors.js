const db = require("../db");
const express = require("express");

const router = express.Router();

router.get("/get_doctors", (req, res) => {
    db.query("SELECT * FROM doctors", (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }

        res.status(200).json(result);
    });
});

module.exports = router;