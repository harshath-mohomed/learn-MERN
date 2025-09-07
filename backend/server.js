require('dotenv').config()


//make express 
const express = require('express')
//mongoose 
const mongoose = require('mongoose')
// routers
const workoutRouters = require('./routes/workouts')
//start express
const app = express()

//middleware
app.use(express.json())

app.use((req, res, next) => {
    console.log(req.path, req.method)
    next()
})

//routing
app.use('/api/workouts', workoutRouters)

//mangodb connection
mongoose.connect(process.env.MONG_URI)
    .then(() => {//listening to a request on port $port
    app.listen(process.env.PORT, () => {
    console.log('listening on port',process.env.PORT)
})})
    .catch((error) => {
        console.log(error)
    })