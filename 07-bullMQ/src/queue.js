import {Queue} from "bullmq"

const connection = {
    host:"localhost",
    port: 6379
};

const emailQueue = new Queue("emails",{connection});

module.exports = {
    emailQueue,
    connection,
}




/*
JavaScript is single-threaded, meaning it can only execute one line of code at a time on its main thread. When doing time-consuming tasks (like fetching data from an API, reading a file, or querying a database), synchronous execution would freeze the entire app.To prevent this, JavaScript uses asynchronous execution, which evolved through three major stages: Callbacks $\rightarrow$ Promises $\rightarrow$ async/await.1. The Precursor: Why Promises Were InventedBefore Promises, asynchronous code relied entirely on callbacks (functions passed as arguments to execute when a task finished).JavaScript// The Old Way: "Callback Hell" / "Pyramid of Doom"
getUser(userId, (user) => {
  getOrders(user.id, (orders) => {
    getOrderDetails(orders[0].id, (details) => {
      generateInvoice(details, (invoice) => {
        console.log(invoice);
      });
    });
  });
});
Problems: Hard to read, impossible to maintain, and error handling requires checking if (err) inside every nested callback.2. What is a Promise?A Promise is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value.The 3 States of a Promise:pending: Initial state; the task is still running.fulfilled (Resolved): The operation completed successfully (resolve(value) was called).rejected: The operation failed (reject(error) was called).Plaintext               +------------------> FULFILLED (.then)
               |  (resolve)
    PENDING ---+
               |  (reject)
               +------------------> REJECTED  (.catch)
Once a Promise settles (fulfilled or rejected), its state is immutable—it cannot change state again.How to Create and Consume a PromiseJavaScript// Creating a Promise
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve({ id: userId, username: "Alex" });
      } else {
        reject(new Error("User not found"));
      }
    }, 1000);
  });
}

// Consuming with .then(), .catch(), and .finally()
fetchUserData(101)
  .then((data) => {
    console.log("User:", data.username);
    return data.id; // Returns a new Promise resolving to data.id
  })
  .then((id) => {
    console.log("Fetching details for ID:", id);
  })
  .catch((err) => {
    console.error("Error occurred:", err.message);
  })
  .finally(() => {
    console.log("Operation finished.");
  });
Promise Chaining: Returning a value or another Promise inside .then() allows chaining sequential async operations in a flat, readable structure.3. What is async / await?Introduced in ES2017 (ES8), async/await is syntactic sugar built directly on top of Promises. It does not replace Promises; it simply allows asynchronous code to be written and read like synchronous code.The Two Keywords:async:Placed before a function declaration.Ensures the function always returns a Promise.If you return a non-promise value (e.g., return 42;), JavaScript automatically wraps it in Promise.resolve(42).await:Can only be used inside an async function (or at the top level of ES modules).Pauses the execution of the async function until the Promise resolves or rejects.Unwraps the Promise and returns the resolved value directly.Comparing the SyntaxUsing Promises (.then / .catch):JavaScriptfunction loadProfile(userId) {
  fetchUser(userId)
    .then((user) => fetchOrders(user.id))
    .then((orders) => {
      console.log("Orders:", orders);
    })
    .catch((err) => {
      console.error("Failed:", err);
    });
}
Using async / await with try...catch:JavaScriptasync function loadProfile(userId) {
  try {
    const user = await fetchUser(userId);       // Waits until fetchUser settles
    const orders = await fetchOrders(user.id);  // Waits until fetchOrders settles
    console.log("Orders:", orders);
  } catch (err) {
    // Catches errors from either fetchUser or fetchOrders
    console.error("Failed:", err);
  } finally {
    console.log("Cleanup complete.");
  }
}
4. Sequential vs. Concurrent ExecutionUnderstanding execution flow is critical when working with multiple asynchronous calls:Case A: Sequential (Dependent Tasks)Use when Task B requires data from Task 1:JavaScript// Step 1 must finish to get auth token
const token = await loginUser(credentials);

// Step 2 needs token
const profile = await getUserProfile(token);
Case B: Concurrent / Parallel with Promise.all (Independent Tasks)Use when tasks do not depend on each other:JavaScript// ❌ Anti-pattern: Unnecessary waiting (~4s total)
const categories = await fetchCategories(); // 2s
const banners = await fetchBanners();       // 2s

// ✅ Concurrent: Both run at the same time (~2s total)
const [categories, banners] = await Promise.all([
  fetchCategories(),
  fetchBanners()
]);
5. Summary Cheat SheetFeaturePromises (.then / .catch)async / awaitFoundationThe core asynchronous engine object.Syntactic wrapper built on top of Promises.ReadabilityMethod chaining (.then().then()).Clean, top-to-bottom procedural flow.Error Handling.catch((err) => ...)Standard try { ... } catch (err) { ... }DebuggingHarder to place breakpoints inside callbacks.Easy step-through debugging line by line.Best PracticeUse for utility concurrency (Promise.all(), Promise.race()).Use inside functions for all async business logic.
 */