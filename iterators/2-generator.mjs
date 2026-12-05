function* letters() {
  console.log("  start");
  yield "a";
  console.log("  after a");
  yield "b";
  console.log("  end");
}

const gen = letters();
console.log("created");
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());

function* range(from, to) {
  for (let current = from; current < to; current += 1) {
    yield current;
  }
}

const numbers = range(1, 4);
console.log(numbers[Symbol.iterator]() === numbers);
console.log([...numbers]);
console.log([...numbers]);

function* naturals() {
  let n = 1;
  while (true) {
    console.log("  yield", n);
    yield n;
    n += 1;
  }
}

for (const value of naturals()) {
  if (value > 3) break;
  console.log(value);
}
console.log("done");

const onlyNext = {
  next() {
    return { value: undefined, done: true };
  },
};
try {
  console.log([...onlyNext]);
} catch (err) {
  console.log(String(err));
}
