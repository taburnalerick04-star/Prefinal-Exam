const express = require('express');
const router = express.Router();

const { Course } = require('../models');



router.post("/new", async (req, res) => {
  try {
    const Course = req.body; 
    await Course.create(Course); 
    Course.create(Course);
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
    const listofCourse = await Course.findALL();
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Student data.",
      error,
    })
  }
})

module.exports = router;
 