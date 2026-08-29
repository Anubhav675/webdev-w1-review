### 1) Why does JavaScript output undefined instead of throwing an error in the following code?
```js
console.log(message);

var message = 'Hi there!';
```
*`var` is hoisted and gets initialized as `undefined` before its declaration is reached during the code execution.*

---

### 2) Why does JavaScript throw an error instead of logging undefined in the following code?

```js
console.log(message);

let message = 'Hi there!';
```
*Answer: `let` and `const` are also hoisted but are not initialized befor declaration is reached during code execution so, they throw error as it is being accessed before initializing*

---

### 3) Explain precisely what happens when the following code is executed.
```js
console.log(showMessage());

const showMessage = function(){
  return 'Hi there!';
};
```
*`const showMessage` is hoisted but is not initialized just like `let`. So, when console.log tries to access the variable *

---

### 4) Why does JavaScript not throw any errors when the following code is executed?

```js
console.log(showMessage());

function showMessage(){
  return 'Hi there!';
}
```
*Function declaration are hoisted and are initialized with function itself(content/code inside of the function) befor the execution of code. So unlike the function expression, it doesn't throw error and can be called before their declaration *

---
