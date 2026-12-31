import UserModel from '../Models/UserModel.js'

export const SignUp = async (req,res)=>{
    const User = await UserModel.create({
        Username: req.body.Username,
        Email: req.body.Email,
        Password: req.body.Password
    })
    if(!User){
        res.status(404).json({message: "Added Failed"})
    }
    res.json({message: "User Register Successfully",User})
}