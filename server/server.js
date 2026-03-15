import express from 'express'
import cors from 'cors'
import './config/dotenv.js'
import router from './routes/events.js'

const app = express()
app.use(cors())



app.use('/events', router)

app.get('/', (req, res) => {
    res.status(200).send('<h1>Listicle</h1>')
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () =>{
    console.log(`🚀 Server listening on http://localhost:${PORT}`)
})