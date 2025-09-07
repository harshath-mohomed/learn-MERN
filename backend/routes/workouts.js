const express = require('express')
const { create } = require('../models/workoutmodels')
const { get_workout, get_workouts, create_workout } = require('../controllers/workoutController') 

const router = express.Router()

//Get all workouts
router.get('/', get_workouts)

//GETY single workout
router.get('/:id', get_workout)

//POST a new workout
router.post('/', create_workout)

//DELETE a workout
router.delete('/:id', (req, res) => {
    res.json({message:'DELETE A WORKOUT'})
})

//UPDATE a workout
router.patch('/:id', (req, res) => {
    res.json({message:'UPDATE A WORKOUT'})
})

module.exports = router