const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { title: 'Buy groceries', completed: false },
    { title: 'Walk the dog', completed: true }
  ]);
});

router.post('/', (req, res) => {
  const newTodo = req.body;
  // هنا تقدر تحفظه في DB لاحقًا
  res.status(201).json(newTodo);
});

module.exports = router;
