# 🪁 Hoisting in JavaScript

**Hoisting** is JavaScript's default behavior of moving declarations to the top of the current scope (function or global).

## 📌 Examples

### 1. Variable Hoisting (`var`)

```js
console.log(a); // undefined
var a = 5;
```

JS moves the declaration `var a;` to the top, but not the assignment.

### 2. Function Hoisting

```js
greet(); // "Hello"
function greet() {
  console.log("Hello");
}
```

Function declarations are hoisted with both name and body.

### 3. let & const

```js
console.log(b); // ❌ ReferenceError
let b = 10;
```

`let` and `const` are hoisted too, but they stay in a **temporal dead zone** until the declaration is evaluated.

## ✅ Interview Tip

- Use `let` and `const` to avoid hoisting confusion.
- Know how function vs variable hoisting differs.