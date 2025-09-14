const Task = require('../models/task.model');
const { validationResult } = require('express-validator');

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }, { '__v': false });
    res.json({ status: 'success', data: { tasks } });
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  }
};


const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.taskId, user: req.user._id });
    if (!task) return res.status(404).json({ status: 'fail', message: 'Task not found' });
    res.json({ status: 'success', data: task });
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  }
};


const addTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ status: 'fail', message: errors.array() });
    }

    const newTask = new Task({
      ...req.body,
      user: req.user._id
    });

    await newTask.save();
    res.status(201).json({ status: 'success', data: newTask });

  } catch (err) {
    console.error(err)
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  }
};


const updateTask = async (req, res) => {
  try {
    const taskId = req.params.taskId;
    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, user: req.user._id },
      { $set: req.body },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ status: 'fail', message: 'Task not found or not yours' });
    }

    res.status(200).json({ status: 'success', message: 'Task updated successfully', data: updatedTask });

  } catch (err) {
    console.error(err)
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  }
};


const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.taskId;
    const deleted = await Task.findOneAndDelete({ _id: taskId, user: req.user._id });

    if (!deleted) {
      return res.status(404).json({ status: 'fail', message: 'Task not found or not yours' });
    }

    res.status(200).json({ status: 'success', message: 'Task deleted successfully' });

  } catch (err) {
    console.error(err)
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
  }
};

module.exports = {
  getAllTasks,
  getTask,
  addTask,
  updateTask,
  deleteTask
};
