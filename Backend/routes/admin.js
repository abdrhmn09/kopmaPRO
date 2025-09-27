const express = require('express');
const {
  getPendingApplications,
  getAllApplications,
  getApplicationDetails,
  approveApplication,
  rejectApplication,
  getStats,
  getAllUsers,
  changeUserRole,
  getActivityLogs,
  getStaffActivityLogs
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Protect all routes and authorize only admin/psda
router.use(protect);
router.use(authorize('admin', 'psda'));

// Application management (admin & psda)
router.get('/applications/pending', getPendingApplications);
router.get('/applications', getAllApplications);
router.get('/applications/:id', getApplicationDetails);
router.put('/applications/:id/approve', approveApplication);
router.put('/applications/:id/reject', rejectApplication);

// Statistics (admin & psda)
router.get('/stats', getStats);

// User management (admin only)
router.get('/users', authorize('admin'), getAllUsers);
router.put('/users/:id/role', authorize('admin'), changeUserRole);

// Activity logs (admin only)
router.get('/activity-logs', authorize('admin'), getActivityLogs);
router.get('/staff-activity-logs', authorize('admin'), getStaffActivityLogs);

module.exports = router;