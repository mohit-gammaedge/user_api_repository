const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const User=require('../models/user.modal');
const { use } = require('passport');

const signAccess=(user)=>{
    jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'15m'});
}

const signRefresh=(user)=>{
    jwt.sign({id:user._id},process.env.JWT_REFRESH_SECRET,{expiresIn:'7d'});
}

exports.register=async({name,email,password})=>{
    const hashed=await bcrypt.hash(password,10);
    const user=await User.create({name,email,password:hashed});
    const {password:_pw,...safeUser}=user.toObject();
    return safeUser;
}

exports.login=async({email,password})=>{
    const user=await User.findOne({email}).select('+password');
    const ok=user && (await bcrypt.compare(password,user.password));
    if(!ok){
        const error=new Error('please enter valid credentials');
        error.status=401;
        throw err;
    }
    return {user,accessToken:signAccess(user),refreshToken:signRefresh(user)};
};

exports.refresh=async(token)=>{
    const payload=jwt.verify(token,process.env.JWT_REFRESH_SECRET);
    const user=await User.findById(payload.id);
    if(!user){
        throw new Error("User not found");
    }
    return signAccess(user);
}