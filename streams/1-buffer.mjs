const word = "кот";
const bytes = Buffer.from(word);
console.log("1:", word.length, bytes.length);
console.log("2:", bytes.subarray(0, 2).toString("utf8"));
console.log("3:", bytes.subarray(0, 3).toString("utf8"));

for (const letter of word) {
  const pair = Buffer.from(letter);
  const first = pair.subarray(0, 1).toString("utf8");
  const second = pair.subarray(1).toString("utf8");
  console.log("halves:", letter, pair, first, second);
}
console.log("кот:", [...bytes]);
console.log("cat 1:", [...Buffer.from("cat 1")]);

const utf8 = Buffer.from("hey", "utf8");
const utf16 = Buffer.from("hey", "utf16le");
console.log("encodings:", utf8.length, utf16.length);

const hey = Buffer.from("hey");
const part = hey.subarray(0, 1);
part[0] = 72; // 72 — код буквы "H"
console.log("4:", hey.toString("utf8"));

const letters = ["h", "e", "y"];
const firstLetter = letters.slice(0, 1);
firstLetter[0] = "H";
console.log("array:", letters);
