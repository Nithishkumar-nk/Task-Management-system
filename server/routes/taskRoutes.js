const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation } = require('../middleware/validate');

router.use(protect);

router.get('/stats/summary', getTaskStats);

router.route('/').post(taskValidation, createTask).get(getTasks);

router
  .route('/:id')
  .get(getTaskById)
  .put(taskValidation, updateTask)
  .delete(deleteTask);

module.exports = router;
