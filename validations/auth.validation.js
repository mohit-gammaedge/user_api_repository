const {z}=require('zod');
const Joi=require('joi');

// Zod: register ke liye

exports.registerSchema=z.object({
    name:z.string().min(2,'Name must atleast 2 characters'),
    email:z.string().email('please enter vallid email'),
    password:z.string().min(6, 'password must have atleast 6 characters')
})

// joi: login ke liye
exports.loginSchema=Joi.object({
    email: Joi.string().email().required(),
    password:Joi.string().required(),
})

// joi: update ke liye (sirf name/email allowed)
exports.updateSchema=Joi.object({
    name:Joi.string().min(2),
    email: Joi.string().email(),
})