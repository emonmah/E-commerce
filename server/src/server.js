const {app, port} = require('./app')
const connectDB = require('./config/db')
app.listen(port, async()=>{
    console.log(`Server is running at port ${port}`)
    await connectDB()
})