exports.validateZod=(schema)=>(req,res,next)=>{
    const result=schema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({
            error:result.error.issue.map((i)=>({field:i.path.join('.'),message:i.message})),
        })
    }
    req.body=result.data;
    next();
}

exports.validateJoi=(schema)=>(req,res,next)=>{
    const {error,value}=schema.validate(req.body,{
        abortEarly:false,stripUnknown:true
    });
    if(error){
        return res.status(400).json({
            errors:error.details.map((d)=>({field:d.path.join('.'),message:d.message}))
        })
    }
    req.body=value;
    next();
}