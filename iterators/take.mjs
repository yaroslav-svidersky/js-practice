export function* take(iterable, count) {
  if (count < 1) return;
  let counter = 1;
  for (const value of iterable) {
    yield value;
    counter += 1;
    if (counter > count) break;
  }
}
