const express = require('express');
const router = express.Router();
const {
  createOrGetPerson,
  getAllPersons,
  getPersonProfile,
  addPayment,
  deletePerson,
} = require('../controllers/personController');
const authenticateToken = require('../middleware/authenticateToken');

// All person routes require authentication
router.use(authenticateToken);

router.route('/').get(getAllPersons).post(createOrGetPerson);

router.route('/:id').get(getPersonProfile).delete(deletePerson);

router.post('/:id/payments', addPayment);

module.exports = router;

