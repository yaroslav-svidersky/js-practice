const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const promise = sleep(300);
console.log(promise);
await promise;
console.log(promise);

async function* ticks(count) {
  for (let i = 1; i <= count; i += 1) {
    await sleep(500);
    yield i;
  }
}

const firstStep = ticks(3).next();
console.log(firstStep);
console.log(await firstStep);

const gen = ticks(3);
console.log(typeof gen[Symbol.iterator], typeof gen[Symbol.asyncIterator]);
try {
  console.log([...ticks(3)]);
} catch (err) {
  console.log(String(err));
}
console.log(await Array.fromAsync(ticks(3)));

const started = performance.now();
const time = () => `${Math.round(performance.now() - started)}ms`;

setTimeout(() => console.log("timer", time()), 700);
console.log("start", time());
for await (const tick of ticks(3)) {
  console.log("tick", tick, time());
}
console.log("done", time());
