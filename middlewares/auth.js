const passport=require('../config/passport');

// AUTHENTICATION : user login hai yaa nahi? (nahi to 401)
exports.authenticate=passport.authenticate('jwt',{session:false});

// AUTHORIZATION: role allowed hai yaa nahi? (nahi to 403)

exports.authorize=(...roles)=>(req,res,next)=>{
    if(!roles.includes(req.user.role)){
        return res.status(403).json({error:'You have no permission'});
    }
    next();
}