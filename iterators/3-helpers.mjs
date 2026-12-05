function* naturals() {
  let n = 1;
  while (true) {
    yield n;
    n += 1;
  }
}

const prices = [10, 20, 30];
try {
  console.log(prices.take(2));
} catch (err) {
  console.log(String(err));
}
console.log(prices instanceof Iterator, prices.values() instanceof Iterator);
console.log(prices.values().take(2).toArray());

const times10 = (n) => {
  console.log("  map", n);
  return n * 10;
};
const isMultipleOf20 = (n) => {
  console.log("  filter", n);
  return n % 20 === 0;
};

console.log("chain:");
console.log(naturals().map(times10).filter(isMultipleOf20).take(2).toArray());

console.log("take first:");
console.log(naturals().take(2).map(times10).filter(isMultipleOf20).toArray());

console.log("array:");
console.log([1, 2, 3, 4].map(times10).filter(isMultipleOf20).slice(0, 2));
