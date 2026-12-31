import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
    Username: {type: String, require: true},
    Email: {type: String, require: true},
    Password: {type: String, require: true},
    Role: {type: String, require: true, default: 'User'}
},{timestamps: true})

const UserModel = mongoose.model("Users",userSchema);

export default UserModel;