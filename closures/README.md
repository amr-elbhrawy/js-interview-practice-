# 🔒 Closures in JavaScript

A **closure** is when a function "remembers" variables from its outer scope — even after that outer function has finished running.

## 📌 Example

```js
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

Even though `makeCounter()` is done running, `counter()` still has access to the variable `count`.  
That's a closure!

## ✅ Why it's useful

- Data encapsulation
- Storing private state
- Used in counters, caching, event handlers with context