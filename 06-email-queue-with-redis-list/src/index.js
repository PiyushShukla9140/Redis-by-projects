import express from "express"
import Redis from "ioredis"

const app = express();
app.use(express.json())

const redis = new Redis(process.env.REDIS_URI || "redis://localhost:6379");
// In redis we can use list architecture
// But there is a problem with list architecture, how can we decide the order in which data can be stored
// How can we decide, in which order they will be deleted
// Therefore we wiil use list as a queue, we will follow fifo (first in forst out) principlr
// Elements will be stored form the left and the removal will start from the right side
// In this project we are going to do it manually but there are also libraries availbale for it



// But there are some issues with this method
// 1) Job loss: Suppose the wroker consumes the job, after the worker performs consumption the server gets crashed job will get lost, there is no retry mechanism
// 2) No retry mechanism
// 3) No parallel worker




// before creating queue we need to create a queue key
const QUEUE_KEY = "queue:emails"

app.post("/emails",async(req,res)=>{
    // The operations or functions that are stored in list are known as jobs as a standard practice
    const job = {
        to : req.body.to,
        subject : req.body.subject || "No content",
        body : req.body.body || "No content",
        createdAt : new Date().toISOString()
    };

    await redis.lpush(QUEUE_KEY,JSON.stringify(job));
    res.json({queued:true,job})

})

// consuming the job from the queue
app.get("/emails/process-one",async(req,res)=>{
    // as we have stored data in string format but we want that in raw format
    const rawJob = await redis.rpop(QUEUE_KEY);
    if(!rawJob){
        return res.json({message:"No jobs in the queue"})
    }

    // as we have extracted the raw job we need to parse it 
    const job = JSON.parse(rawJob);

    res.json({message:"Email sent",job})
})






app.listen(3000,()=>{
    console.log("Server is running on port http://localhost:3000");
})