const allowedTo = (...roles) => {
    return (req, res, next) => {
        let role = req.user.role;
        console.log('roles', roles);
        if (roles.includes(role)) {
            next();
        }else{
            res.status(400).json({error:'somthing error'})
        }
        
    }
}


module.exports = allowedTo;