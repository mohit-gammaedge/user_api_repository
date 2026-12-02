const passport=require('passport');
const {Strategy:JwtStrategy,ExtractJwt}=require('passport-jwt');
const User=require('../models/user.modal')

//Token pehle cookie me dhundho, nahi mila to Authorization: Bearer header me
const cookieExtractor=(req)=>{
    req?.cookie?.accessToken || null;
}

passport.use(
    new JwtStrategy(
        {
            jwtFromRequest:ExtractJwt.fromExtractors([
                cookieExtractor,
                ExtractJwt.fromAuthHeaderAsBearerToken(),
            ]),
            secretOrKey:process.env.JWT_SECRET,
        },
        async (payload,done)=>{
            try{
                const user=await User.findById(payload.id);
                return done(null, user ||false); //user mila to req.uer me aa jata hai
            }catch(error){
                return done(err,false);
            }
        }
    )
);

module.exports=passport;