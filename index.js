const express = require('express')
const app = express()

app.use(express.json())

app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' })
})

const usersRouter = require('./users')
app.use('/api/users', usersRouter)

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})