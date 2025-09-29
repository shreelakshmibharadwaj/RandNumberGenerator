const output = document.getElementById("output");
const btn = document.getElementById("btn");

// Callback ex
function getNumberWithCallback(callback) {
  const num = Math.floor(Math.random() * 100);
  callback(`Callback: Generated number is ${num}`);
}

// Promise ex
function getNumberWithPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const num = Math.floor(Math.random() * 100);
      resolve(`Promise: Generated number is ${num}`);
    }, 1000);
  });
}

// Async/Await ex
async function getNumberAsync() {
  const num = Math.floor(Math.random() * 100);
  return `Async/Await: Generated number is ${num}`;
}

// Button click - run all
btn.addEventListener("click", async () => {
  // 1. Callback
  getNumberWithCallback((msg) => {
    output.innerText = msg;
  });

  //  Promise
  getNumberWithPromise().then((msg) => {
    setTimeout(() => {
      output.innerText = msg;
    }, 2000);
  });

  // Async/Await
  const asyncMsg = await getNumberAsync();
  setTimeout(() => {
    output.innerText = asyncMsg;
  }, 4000);
});
