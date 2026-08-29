import express from "express"
import Redis from "ioredis"


const app = express();

app.use(express.json());
// this is middleware which is required so we can send data properly


const redis = new Redis(process.env.REDIS_URI || "redis://localhost:6379");

const BANNER_KEY = "app:banner"
// this banner_key is always defined in another file constant.js, more names for that file 


app.post("/banner",async(req,res)=>{
    await redis.set(BANNER_KEY, req.body.message || "Welcome to this website");

    res.json({success:true})
})

app.get("/banner",async(req,res)=>{
    const message = await redis.get(BANNER_KEY);
    res.json({message})
})

app.delete("/banner",async(req,res)=>{
    await redis.delete(BANNER_KEY);
    res.json({success:true})
})

// there also exists a fumctiom to check whether the banner key exists or not
app.get("/banner/exists",async(req,res)=>{
    const exists = await redis.exists(BANNER_KEY)
    res.json({exists:boolean(exists)})
    // Without converting to boolean, this method would return 0 or 1, 1 means the banner exists and 0 means it doesnt
})

app.listen(3000,()=>{
    
    console.log(`server is listening on port http://localhost:3000`)
});