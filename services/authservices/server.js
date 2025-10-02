const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
const userroutes = require('./routes/userroutes')
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
app.use('/user',userroutes)
mongoose.connect('mongodb://localhost:27017/jobify')
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error(err));

app.get('/',(req,res)=>res.send("jobify auth service"))

app.listen(3000,()=>console.log('server initiated and running at port 3000'))