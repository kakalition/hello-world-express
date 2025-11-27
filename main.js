const express = require('express')
const app = express()
app.use(express.json())
const port = 3000



app.get('/', (req, res) => {
    res.send('Hello World!')
})

const users = []

app.get('/users', (req, res) => {
    res.send(users)
})

/*
 * Endpoint to create a new user
 * name: string (required)
 */
app.post('/users', (req, res) => {
    const newUser = req.body

    if (!newUser || !newUser.name) {
        return res.status(400).send({ message: 'User object with a name is required.' })
    }

    newUser.id = users.length + 1
    users.push(newUser)

    res.status(201).send(newUser)
})

const pendaftaran = []

app.get('/pendaftaran', (req, res) => {
    res.send(pendaftaran)
})

/*
 * Endpoint to create a new user
 * name: string (required)
 * tanggal_lahir: string (required)
 * jenis_kelamin: string (required)
 */
app.post('/pendaftaran', (req, res) => {
    const newUser = req.body

    if (!newUser.name) {
        return res.status(400).send({ message: 'Name is required.' })
    }

    if (!newUser.tanggal_lahir) {
        return res.status(400).send({ message: 'Tanggal Lahir is required.' })
    }

    if (!newUser.jenis_kelamin) {
        return res.status(400).send({ message: 'Jenis Kelamin is required.' })
    }

    newUser.id = pendaftaran.length + 1
    pendaftaran.push(newUser)

    res.status(201).send(newUser)
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})