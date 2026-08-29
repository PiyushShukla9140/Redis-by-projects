# Foundation of redis
Redis (which stands for REmote DIctionary Server) is an ultra-fast, in-memory data store. 

Instead of saving data to a slow hard drive or SSD like traditional databases do, Redis keeps all its data directly in your computer's RAM (Random Access Memory). Because reading from and writing to RAM happens almost instantly, Redis can process hundreds of thousands of operations per second with sub-millisecond response times. 

The Real-World Analogy 

Traditional Database (like PostgreSQL or MongoDB): Think of a massive filing cabinet in the basement. It holds a huge amount of organized paperwork permanently, but walking down to find a file takes time. 

Redis: Think of sticky notes stuck right on your desk. You can only fit the most important, frequently used items, but you can read and write on them instantly without leaving your chair. 

Key Features of Redis 

In-Memory Storage: Keeps data in RAM for extreme read/write speeds. 

Key-Value & Rich Data Structures: Instead of tables with rows and columns, it stores data as key: value pairs, but values can also be lists, sets, hashes, sorted sets, or streams. 

Optional Persistence: Even though it runs in RAM, Redis can periodically write snapshots or append logs to a disk so data isn't lost if the server restarts. 

Single-Threaded Event Loop: Executes commands one by one in memory without locking overhead, making operations atomic and predictable. 

Common Use Cases 

Use Case 

How Redis Helps 

Example 

Caching 

Stores results of heavy database queries temporarily so repeated user requests load instantly. 

E-commerce product details or user profile cards. 

Session Management 

Keeps track of logged-in users across multiple web servers. 

Storing auth tokens or active shopping carts. 

Rate Limiting 

Tracks and limits how many requests an IP or user makes per minute. 

Preventing API abuse or login brute-force attacks. 

Leaderboards & Counting 

Uses sorted sets to rank scores or increment counters in real time. 

Gaming high-score boards or live view counters. 

Message Queues / Pub-Sub 

Passes messages between microservices or broadcasts real-time updates. 

Chat applications or notification delivery. 

 

 

 

Here is something that I want to talk about,  

The diagram created around (10:55) illustrates the relationship between a database (DB) and an in-memory store (like Redis) within an application architecture.  

Here is the breakdown of that concept: 

The Database as a 'Notebook': The speaker refers to the primary database (e.g., MongoDB or Postgres) as the "truth source" or a "notebook" (10:53). It holds the permanent, reliable records. 

In-Memory Store as 'Handwritten Notes': He compares the in-memory cache to writing notes on your hand (10:59). It is a fast, temporary storage layer used for quick access, but it is not the ultimate place where permanent truth resides. 

Architectural Flow: When the application receives a request, it first checks the in-memory store.  

If the data is found there, it responds immediately, which is significantly faster. 

If the data is not there (a "cache miss"), it queries the primary database, retrieves the information, and usually saves a copy in the in-memory store to speed up future requests (8:05). 

The key takeaway is that Redis is never a replacement for your database; it is a complementary layer designed to optimize speed by offloading frequently accessed data from the permanent storage system (10:30). 

The network latency mentioned in the video (8:53 - 10:27) refers to the time delay caused by sending requests over a network between your backend application and the Redis cache or database. 

Key points regarding this latency: 

Physical Distance/Infrastructure: Even if Redis is exceptionally fast because it stores data in memory, the application still has to make a "network call" to communicate with it. This travel time across the network is the latency that cannot be avoided unless the cache is moved inside the application itself (which is rare) (9:06 - 9:35). 

Impact on Speed: While Redis is significantly faster than a traditional disk-based database, the total response time will always include the overhead of this network hop (9:16). 

System Design Consideration: The speaker emphasizes that when developers measure Redis as "fast," they often overlook this inevitable network delay. If both your application and Redis are hosted in the same network environment (like a Virtual Private Cloud or VPC), this latency is minimized, but it is a factor that should always be accounted for in system design (10:16 - 10:27). 

 

 

Here we are going to understand the need of Redis with this example: 

When there was a single user, we had a single node server and the read/write operations in database were quite simple and easy. 

But what if there comes large number of users, we created multiple servers but the database remained as it is. 

Thos decreased the operation speed in the database, This situation can be called as Database bottleneck. 

Here comes the solution redis, it literally the read operations for the database, we cant decrease the write operation because ultimately,  permanently storage of the data is the primary database not redis 

How it decreases the read Operation? 

There are two things we need to understand first; 

Cache Hit: If the data which is currently required is found in redis then we dont need perform the read operation in the mongoDb. 

Cache Miss: If the required data is not in the Redis, then we will perform the read operaition in mongoDb and then retrieve the data, also store the copy of the data in redis for future use. 

Cache hit is comparatively faster operation then cache miss. 

Here this diagrams explains that 

 Redis is used for caching: The diagram beside cache box explains that when client sends a request it goes to Redis and Redis return cache data  

Redis is used as session store, where sessions of multiple users are stored, now you don’t need to ask dB which user is logged in or not, reducing dB calls. 

If user logs out, toh DB me call krke session inactive redis me bhi store krado. 

It also works as otp store: In large scale applications otps are stored in Redis. 

Otp is short lived (usually from 5 to 15 min), so we can store it in the redis. 

Now a question arrives what if Redis crashes, Otp is not that sensitive data that cannot be requested again. 

 

It is used for rate limiting:  

Why: It prevents abuse by tracking how many times a user has performed a specific operation (like login request, or otp requests) within the set timeframe. 

How it used for rate limiting: You maintain a counter in Redis associated with a specific user or IP. Once the count reaches a limit (e.g. six attempts), you set a Time-To-Live (TTL). The user remains 	blocked until the TTL expires, at which point Redis automatically removes the record, allowing the user to try again without ever hitting the primary database. 

Message Queues or job queues:  

Why Use Redis as a Queue? 

Offload Slow Tasks: Heavy jobs (e.g., sending emails, resizing images, generating PDFs) make web APIs slow if done synchronously. Offloading them keeps your API instant for users. 

Extreme Speed: Because Redis lives in RAM, adding and picking up tasks takes less than a millisecond. 

Simplicity & Built-in Atomic Operations: Commands like LPUSH and RPOP guarantee that no two workers pick up the same job at the same time. 

How to use redis as a queue: 

Think of a busy restaurant kitchen: 

The Waiter (Web API): Takes an order from a customer, writes it on an order slip, and clips it to the order wheel (Redis Queue). The waiter immediately returns to serve other guests without waiting for the food to be cooked. 

The Order Wheel (Redis): Simply holds the slips in the exact order they arrive (first slip in, first slip out). 

The Chef (Background Worker): Whenever free, reaches over, takes the oldest slip off the wheel, and cooks the meal. If no slips are there, the chef just waits until one is clipped. 

Step-by-Step Flow 

User signs up  -->  API creates ticket: "Send welcome email" 
                             | 
                             v 
                  [ Redis List / Queue ]  <-- Ticket waits here in RAM 
                             | 
                             v 
Worker grabs ticket  -->  Worker actually sends the email in background 
 

Producer: Puts a task ticket into Redis and instantly tells the user "Done!" 

Redis: Holds the line of tickets in memory safely and ultra-fast. 

Consumer: Pulls tickets one by one and does the actual heavy lifting. 

1. Top Section: Key-Value Storage Patterns 

Redis stores data in pairs: a unique Key on the left and its Value on the right. Using colons (:) is standard practice to organize and namespace data logically: 

"product:all" : [ {}, {} ] 

What it does: Caches a full list/array of product objects. 

Use case: Prevents running heavy database queries when fetching the product catalog on high-traffic e-commerce pages. 

"otp:98989898" : 342324 

What it does: Maps a phone number to a generated one-time password (OTP). 

Use case: Instant lookup when a user submits an OTP for verification. 

"session:abcd123" : "{ userid: 4, role: user }" 

What it does: Stores a logged-in user’s session token along with basic user details in JSON string format. 

Use case: Fast authentication check across multiple microservices or backend servers. 

2. Bottom Section: TTL (Time to Live) & Auto-Deletion 

TTL is a timer attached to a key that tells Redis how long the data should stay alive before it gets automatically purged from RAM. 

Timeline Breakdown: 

t = 0 (Key Creation): The key (e.g., an OTP) is saved with a TTL of 90 seconds. It is valid and readable. 

Between t = 0 and t = 90s: If the user attempts verification, Redis returns the value instantly. 

t = 90s (Expiration Threshold): The set TTL expires. 

t = 90s to t = 180s (Red Line / Post-Expiration): The key becomes invalid and is auto-deleted by Redis. Any lookup after this point returns null / nil. 

Most Important thing to know about Redis is that “It is not the solution for every problem”. 

How to identify when to use Redis? 

If there is a situation to remove read pressure from the database, then Redis can possibly be used. 

Temp data which has its own expiry (e.g. OTP): Redis could be used here. 

Shared Counter: Jaise likes dekhni ho, kitno ne share kiye, yaa phir rate limiting then redis could possibily the solution here. 

For background jobs or message queues. 

 

 