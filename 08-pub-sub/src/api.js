import express from "express"
import Redis from "ioredis"

const app = express();

const publisher = new Redis(process.env.REDIS_URI||"redis://localhost:6379")


app.post("/notifications",async(req,res)=>{
    const payload = {
        title:req.body.title || "Default title",
        createdAt : new Date().toISOString(),
    }

    const receiver = await publisher.publish("notifications",JSON.stringify(payload));
    res.json({message:`Notification sent to ${receiver} subcriber`});
})
// here we have created a notification channel 
// which subscriber is going to subscribe and recieve a message

app.use(express.json());

app.listen(3000,()=>{
    console.log("Server us listening on http://localhost:3000");
})