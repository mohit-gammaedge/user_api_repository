const express = require('express');
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());
app.get("/health",(req,res)=>{
    res.json({
        "status":"working",
    })
})
app.use('/api/users', userRoutes);

module.exports = app;