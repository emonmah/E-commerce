const express = require('express');
const morgan = require('morgan')
const createError = require('http-errors')
const router = require('./routes/userRouter');
const { errorResponse } = require('./controllers/responseController');
require('dotenv').config()

const app = express();

app.use(express.json())
app.use(morgan('dev'))
app.use(express.urlencoded({extended: true}))
app.use('/api/user', router)
const port = process.env.SERVER_PORT
app.get('/', (req, res)=>{
    res.status(200).send({
        success: true,
        message:'Welcome to base route http://localhost:8080'
    })
})

//client error
app.use((req, res, next)=>{
    next(createError(404,'Route not found'))
})
//server error
app.use((err, req, res, next)=>{
    return errorResponse(res,{
        statusCode: err.status,
        message: err.message
    })
})


module.exports = {
    app,
    port
}