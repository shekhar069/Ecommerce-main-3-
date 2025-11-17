require('dotenv').config();
// ensure DB is connected before starting the server
require('./db');

const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const routes = require('./Route/route')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => res.send('Hello World!'))
app.use('/', routes)


app.listen(port, () => console.log(`Server listening on port ${port}!`))