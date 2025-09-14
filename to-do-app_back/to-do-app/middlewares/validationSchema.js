const { body } = require('express-validator');

const taskValidationSchema = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isString()
    .withMessage('Title must be a string'),

  body('completed')
    .optional()
    .isBoolean()
    .withMessage('Completed must be a boolean'),
];

module.exports = taskValidationSchema;
