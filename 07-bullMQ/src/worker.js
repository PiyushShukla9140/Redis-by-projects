import {worker} from "bullmq"
import {connection} from "./queue.js"

const worker = new Worker(
    //Step 1: (queue name) konse se queue me se job kleke aana h
    "emails",


    // step 2: function
    async(job)=>{
        console.log("Processing email job ....",job.id,job.name,job.data);
        (await new Promise((resolve)=>setTimeout(resolve,1500))),
        console.log("Email job completed.",job.id,job.name.job.data)
    },

    // step 3: connection
    {connection}
);



// Step 4: Listening events
worker.on("completed",(job)=>{
    console.log("Job completed",job.id,job.name,job.data)
})

worker.on("failed",(job,err)=>{
    console.log("Job failed",job.id,job.name,job.data,err)
})