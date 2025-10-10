const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const jobroutes = require('./routes/jobRoutes')
const app = express()
app.use(express.json())
app.use(cors())
app.use('/job',jobroutes)
mongoose.connect('mongodb://localhost:27017/jobify')
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error(err));
app.listen(5001,()=>{
    console.log("server initiated and runnig")
})