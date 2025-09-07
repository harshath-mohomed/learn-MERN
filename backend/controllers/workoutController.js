 const { get } = require('mongoose')
const Workout = require('../models/workoutmodels')

 //get all workouts
const get_workouts = async (req, res) => {
    const workouts  = await Workout.find({}).sort({createdat : -1})

    res.status(200).json(workouts)
}

 //get a single workout
const get_workout = async (req, res) => {
    const {id} = req.params

        const workout = await Workout.findById(id)
        if(!workout){
            return res.status(404).json({error: 'No such workout'})
        }
        res.status(200).json(workout)
}

 //create a workout
const create_workout = async (req, res) =>{
     const {title, load, reps} = req.body
    try{
        const workout = await Workout.create({title,load,reps})
        res.status(200).json(workout)
    }catch(error){
        res.status(400).json({error: error.message})
    }
}

 //delete a workout


 //update a workout
 

 module.exports = {
    get_workouts,
    get_workout,
    create_workout
 } 