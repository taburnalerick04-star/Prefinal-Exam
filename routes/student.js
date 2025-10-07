const express = require('express');
const router = express.Router();

const { Student } = require('../models');



router.post("/new", async (req, res) => {
  try {
    const Student = req.body; 
    await Student.create(Student); 
    Student.create(Student);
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
    const listofStudent = await Student.findALL();
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Student data.",
      error,
    })
  }
})

module.exports = router;
 