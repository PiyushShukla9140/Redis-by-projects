// we have used redis.set command in previous projects
// now we are going to use redis.hset command: hset stores object and allows update operation
// set doesnt perform update operation it completely replaces the old value, while h set performs update operation
// There is also a hgetall command available: fetches entire object

import express from "express"
import Redis from "ioredis"

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URI || "redis://localhost:6379");
// For user profile, first we need to store the user state in reds

app.post("/user/:id/json",async(req,res)=>{
    await redis.set(`user:${req.params.id}:json`,JSON.stringify(req.body));
    res.json({savedAs : "json"})
})

app.get("/user/:id/json",async(req,res)=>{
    const raw = await redis.get(`user:${req.params.id}:json`);
    res.json({user : raw? JSON.parse(raw) : null});
})

// these above were the default method to store the current user state
// But now we are going to use hset and hgetall

app.post("/user/:id/hash",async(req,res)=>{
    await redis.hset(`user:${req.params.id}:hash`,req.body)
    res.json({savedAs : "hash"})
})

app.get("/user/:id/hash",async(req,res)=>{
    const user = await redis.hgetall(`user:${req.params.id}:hash`)
    res.json({user});
})

// you will not notice any change in the result but the behind the scene architecture in redis changes
// behind the scene .set store value in simple string format such as json, text
// while .HSET works with Hashes (nested objects or key-value dictionaries inside a single Redis key).
// if you want to update the values then : 
// 1) if you are using .set then you need to overwrite the entire value 
// 2) if you are using .hset then you can single field without touching others
/*
Data Retrieval =>  .set:Fetch everything at once with GET.               .hset: Fetch specific fields (HGET) or everything (HGETALL)
Memory Efficiency =>  .Set: Higher overhead if storing JSON strings.        .hset: More memory efficient for objects (uses ziplist internally)
 */


app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
})