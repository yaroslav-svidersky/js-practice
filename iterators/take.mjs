export function* take(iterable, count) {
  let counter = 1;
  if (counter > count) return;
  for (const value of iterable) {
    if (counter > count) break;
    yield value;
    counter += 1;
    if (counter > count) break;
  }
}
