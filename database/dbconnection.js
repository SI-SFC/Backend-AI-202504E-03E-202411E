import mongoose from "mongoose";

const dbconnection = async () => {
    await mongoose.connect("mongodb://localhost:27017/Project04E")
        .then(() => console.log("MongoDb Connected"))
        .catch((error) => console.log(error))
}

export default dbconnection