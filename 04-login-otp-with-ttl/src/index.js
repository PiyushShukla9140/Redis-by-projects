import express from "express"
import Redis from "ioredis"

const app = express();


app.use(express.json())


const redis = new Redis(process.env.REDIS_URI || "redis://localhost:6379");

function otpKey(phone){
    return `otp:${phone}`;
}


app.post("/otp",async(req,res)=>{
    const {phone} = req.body;
    const otp = Math.floor(100000+Math.random()*900000).toString();

    // As we are going to set ttl for the otp therefore we are going to use redis to store otp not the primary database
    await redis.set(otpKey(phone),otp,"EX",300)
    return res.json({message:"Otp sent: ",otp})
})

// before verification we need to fetch the otp from redis, so we can use redis.get
app.post("/otp/verify",async(req,res)=>{
    const {phone,otp} = req.body;
    const savedOtp = await redis.get(otpKey(phone))
    if(!savedOtp){
        return res.status(400).json({message:"otp expired or not found"});
    }

    if(savedOtp !== otp){
        return res.status(400).json({message:"Invalid otp"});
    }

    // assuming that after passing this cheks here you have connected to mongo db and implemented user validation 

    await redis.del(otpKey(phone));
    res.json({message:"Otp verified successfully"})
})


app.get("/otp/:phone/ttl",async(req,res)=>{
    const ttl = await redis.ttl(otpKey(req.params.phone));
    // redis ttl method returns the metadata associated with that key not the value of that key
    // metadata can be of many types
    // attempts, maxAttempts, createdAt, lastAttemptAt, blockedUntil etc (you can check it on ioredis website)
    res.json({ttl});
})



app.listen(3000,()=>{
    console.log(`Server is listening on http://localhost:3000`)
})