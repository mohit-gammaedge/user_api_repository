const rateLimit=require('express-rate-limit');

// Poori API: 15 min me 100 requests

exports.apiLimiter=rateLimit({
    windowMs:15*60*100,
    limit:100,
    message:{error:'Bahut zyada requests, thodi der baad try karo'},
});

// Login : 15 min me sirf 5 try (password guess attack rokne ke liye)

exports.loginLimiter=rateLimit({
    windowMs:15*60*1000,
    limit:5,
    message:{error:'bahut zyada attempts, 15 min baad try karo'},
})