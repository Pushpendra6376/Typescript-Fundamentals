const message: string = "Hello TypeScript from Codespaces";
console.log(message);



function add(...nums: number[]): number {
  let sum = 0;
  for (const n of nums) {
    sum += n;
  }
  return sum;
}

console.log(add(1, 2));        // 3
console.log(add(1, 2, 3));     // 6
console.log(add(1, 2, 3, 4));  // 10


const user1 = { name: "Alice", age: 25 };
console.log(user1.name);
user1.age = 30;
console.log(user1.age);