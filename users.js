const express = require('express')
const router = express.Router()

let users = []
let id = 1

// Get all users
router.get('/', (req, res) => {
    res.json(users)
})

// Create a user
router.post('/', (req, res) => {
    const user = {
        id: id++,
        name: req.body.name,
        email: req.body.email
    }
    users.push(user)
    res.status(201).json(user)
})

// Update a user
router.put('/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).json({ message: 'User not found' })
    user.name = req.body.name
    user.email = req.body.email
    res.json(user)
})

// Delete a user
router.delete('/:id', (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id))
    res.json({ message: 'User deleted' })
})

module.exports = router