const express = require('express');
const bodyParser = require('body-parser');
const taskRoutes = require('./routes/tasks.route');
const userRoutes = require('./routes/users.route');
const connection = require('./db/connection')
const path = require('path');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

connection();

app.listen(5000, () => {
    console.log("Server is running on port http://localhost:5000")
})
