import mongoose from "mongoose";

const mongodbConnect = () => {
    return mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDb connect successfully!");
    }).catch((err) => {
        console.log(`Data Base error: ${err}`);
    })
}

export default mongodbConnect;
