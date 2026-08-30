import express from "express"
import {emailQueue} from "./queue.js"
import { Backoffs } from "bullmq";




const app = express();

app.use(express.json())


app.post("/welcome-email",async(req,res)=>{
    const job = emailQueue.add(
        "send welcome email",
        {
            to:req.body.to,
            name:req.body.name || "Leaner"
        },
        //configuration
        {
            attempts:3,// attempts yaani agar worker crash kr jaaye toh sirf 3 baar hi job queue me jaayegi usse jyada nhi
            backoff:{
                type:"exponential",
                delay:1000
            }
        }
    )

    res.json({messsage: "Welcome job added to queue.",jobId:job.id})
})

app.listen(3000,()=>{
    console.log("Server is listening on http;//localhost:3000")
})