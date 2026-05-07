import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
const app = express()
app.use(morgan('dev'))
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))
app.get('/api', (req, res) => {
    res.json({ message: 'Hello from the backend!' })
})

app.get('/api/data', (req, res) => {
    console.log('Received request for /api/data')
    const data = {
        id: 1,
        name: 'Sample Data',
        description: 'This is some sample data from the backend.'
    }
    res.json(data)
})
app.get('/', (req, res) => {
    const data = {
        id: 1,
        name: 'Sample Data',
        description: 'This is some sample data from the backend.',
        message:"docker compoose is running "
    }
    res.json(data)
})

app.listen(3000, () => {
    console.log('Server is running on port 3000 welcome ')
})