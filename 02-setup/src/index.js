import express from 'express';
import Redis from 'ioredis';
import mongoose from 'mongoose'


const app = express();

// For database connection we create a dbConnect file somewhere else in the project and then import it here
// Redis also uses same structure, the client creation for the redis is easier compare to mongo


// But we are here learning how to setup redis for our project we are going to declare it here

const redis = new Redis(process.env.REDIS_URI || "redis://localhost:6379")
// Where did this localhost 6379?
// This came from the image setup in the docker



// now we are going to ping a reply from redid, for this we are going to use a dedicated redis method redis.ping
app.get("/redis",async(req,res)=>{
    const reply = await redis.ping();
    // res.json({message:`Replied with ${reply}`});
    res.json({redis:reply});
});


app.get("/mongo",async(req,res)=>{
    const url = process.env.MONGODB_URI || "mongodb://localhost:27017/chai_aur_redis";

    if(mongoose.connection.readyState === 0){
        await mongoose.connect(url)
    }

    res.json({mongo:`connected`,database:mongoose.connection.name});
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
