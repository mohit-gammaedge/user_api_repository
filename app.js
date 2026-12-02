// const express = require('express');
// const userRoutes = require('./routes/user.routes');

// const app = express();
// app.use(express.json());
// app.get("/health",(req,res)=>{
//     res.json({
//         "status":"working",
//     })
// })
// app.use('/api/users', userRoutes);

// module.exports = app;

const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const passport = require('./config/passport');
const { apiLimiter } = require('./middlewares/rateLimit');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

app.use(express.json());
app.use(cookieParser());          // req.cookies banata hai
app.use(passport.initialize());
app.use('/api', apiLimiter);      // rate limit poori API pe
app.use('/uploads', express.static('uploads')); // uploaded images dikhane ke liye

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Global error handler (multer ke errors yahan aate hain)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.message === 'Sirf image file allowed hai') {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: err.message });
});

module.exports = app;