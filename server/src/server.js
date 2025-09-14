const express  = require('express')
const dotenv = require('dotenv')
const router = require('./routes/userDetailsRoute')
const dbConfig = require('./db/userDbConfig')
const cors = require('cors')
dotenv.config()
const PORT = process.env.PORT || 5555

const app = express()

dbConfig()

const corsOptions = {
    origin:true,
    credentials: true, 
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'Accept',
        'Origin'
    ]
}

// Apply CORS middleware
app.use(cors(corsOptions))

app.use(express.json({limit:"100mb"}))
app.use(express.urlencoded({limit:"100mb"}))
app.use('/api',router)
app.get('/',(req,res)=>{
    res.status(200).json({message:"WE ARE READY TO GO"})
})

app.listen(PORT,()=>{console.log(`Server is running in PORT ${PORT}`)})