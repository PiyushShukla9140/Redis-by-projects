import Redis from "ioredis"

const subscriber  = new Redis(process.env.REDIS_URI || "redis://localhost:6379");


subscriber.subscribe("notifications",(err)=>{
    if(err){
        console.error("Failed to subscribe: %s",err.message);
    }

    console.log("Subscribed successfully")
})// notifications is the channel jaha pe subscriber ne subscribe kiya h, channel joh producer ne banaya h and message bheja for the subscriber

// event listener
subscriber.on("message",(channel,message)=>{
    console.log("Received message from ",channel,":",JSON.parse(message))
})