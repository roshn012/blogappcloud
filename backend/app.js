const express=require('express')
const app=express()
require('dotenv').config()
const PORT=process.env.PORT
const connectDB=require('./db/connection')
const morgan =require('morgan');
const cors=require('cors')
const jwt=require('jsonwebtoken')
const postRoutes=require('./routes/postRoutes')
const userRoutes=require('./routes/userRoutes')
connectDB()


app.use(morgan('dev'));
app.use(cors())
app.use('/blog',postRoutes)
app.use('/user',userRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`App is listening at ${process.env.PORT}`)
})