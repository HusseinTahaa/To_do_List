const express = require('express');
const taskValidationSchema = require('../middlewares/validationSchema');
const verifyToken = require('../middlewares/verifyToken');
const allowedTo = require('../middlewares/allowedTo')

const tasksController = require('../controllers/tasks.controller');

const router = express.Router();

router.use(verifyToken);

router
  .route('/')
  .get(tasksController.getAllTasks)
  .post(taskValidationSchema, tasksController.addTask);

router
  .route('/:taskId')
  .get(tasksController.getTask)
  .patch(taskValidationSchema, tasksController.updateTask)
  .delete(tasksController.deleteTask);

module.exports = router;