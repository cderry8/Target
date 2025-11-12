const express = require('express');
const router = express.Router();
const protect = require('../middleware/protect');
const {
  createStaff,
  getAllStaff,
  updateStaff,
  deleteStaff,
} = require('../controller/staffcontroller');


router.post('/upload', protect, createStaff);
router.get('/', getAllStaff);
router.put('/:id', protect, updateStaff);
router.delete('/:id', protect, deleteStaff);

module.exports = router;
