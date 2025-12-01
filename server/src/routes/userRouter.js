const { getUser, createUser, updateUser, getUserbyId, deleteUser } = require('../controllers/userController')

const router = require('express').Router()

router.get('/all', getUser)
router.get('/:id', getUserbyId)
router.post('/', createUser)
router.put('/:id', updateUser)
router.delete('/:id', deleteUser)


module.exports = router