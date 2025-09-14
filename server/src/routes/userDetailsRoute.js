const express = require('express');
const { saveUser, editUSer, getAllUsers } = require('../controller/userDetailsController'); 

const router = express.Router();

router.post('/users', saveUser);        
router.get('/all-users', getAllUsers);  
router.put('/users/:id', editUSer);     

module.exports = router;