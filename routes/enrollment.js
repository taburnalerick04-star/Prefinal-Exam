const express = require('express');
const router = express.Router();

const { Enrollment } = require('../models');



router.post("/new", async (req, res) => {
  try {
    const Enrollment = req.body; 
    await Enrollment.create(Enrollment); 
    Enrollment.create(Enrollment);
    res.status(200).send({
      message: "Successfully created",
      error,
    });

 
  } catch (error) {
    res.status(500).send({
      message: "An error occurred during adding new category",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofEnrollment = await Enrollment.findALL();
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Student data.",
      error,
    })
  }
})

module.exports = router;
 