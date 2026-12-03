const letters = ["a", "b"];
const iterator = letters[Symbol.iterator]();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

const ages = { ann: 30, bob: 25 };
console.log("ages:", typeof ages[Symbol.iterator]);
try {
  for (const x of ages) {
    console.log(x);
  }
} catch (err) {
  console.log(String(err));
}
for (const item of Object.entries(ages)) {
  console.log(item);
}

const ageByName = new Map();
ageByName.set("ann", 30);
ageByName.set("bob", 25);
console.log("ageByName:", typeof ageByName[Symbol.iterator]);
for (const item of ageByName) {
  console.log(item);
}

const range = (from, to) => ({
  [Symbol.iterator]() {
    console.log("  [Symbol.iterator] called");
    let current = from;
    return {
      next() {
        console.log("  next, current =", current);
        if (current >= to) return { value: undefined, done: true };
        const value = current;
        current += 1;
        return { value, done: false };
      },
    };
  },
});

const numbers = range(1, 4);
console.log("numbers:", numbers);
console.log([...numbers]);
console.log([...numbers]);

function toArray(iterable) {
  const iterator = iterable[Symbol.iterator]();
  const resArray = [];
  while (true) {
    const step = iterator.next();
    if (step.done) break;
    resArray.push(step.value);
  }
  return resArray;
}

console.log(toArray(numbers));
console.log(toArray("hi"));
console.log(toArray(ageByName));
