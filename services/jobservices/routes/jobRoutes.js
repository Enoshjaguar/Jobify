const express = require('express')
const {addjob} = require('../controllers/JobController')
const router = express.Router()
router.post('/newjob',addjob)
module.exports = router