const express = require('express')
const app = express()
const port = 3005

const db = require('./models');

const courseRouter = require('./routes/course')
const enrollmentRouter = require('./routes/enrollment')
const studentRouter = require('./routes/student')

app.use(express.json());

app.use("/api/match", courseRouter),
app.use("/api/enrollment", enrollmentRouter),
app.use("/api/student", studentRouter),

app.get("/",(req,res) => {
    res.send("cya ra");
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

db.sequelize.sync()
.then(() => {
})

app.listen(port, () => {
  console.log(`Server Running at http://localhost:${port}`)
})
