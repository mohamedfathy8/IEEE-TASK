function repeatLetters(string, number) {
  let result = "";
  for (let i = 0; i < string.length; i++) {
    result += string[i].repeat(number)
  }
  return result;
}
console.log(repeatLetters("Hi", 3)); // "HHHiii"
console.log(repeatLetters("AB", 2)); // "AABB"

//Synchronous
const price = 100;
const quantity = 2;
const total = price * quantity;
console.log(total);

//Asynchronous
console.log('1');
setTimeout(() => {console.log('2')}, 2000);
console.log('3');

//map
const products = [{ name: "laptop", price: 1000 } , { name: "keyboard", price: 50 }];
const a = products.map(product => product.name);

//filter
const b = products.filter(product => product.price < 100);

//reduce
const c = products.reduce((sum, product) => sum + product.price, 0);

console.log(a);
console.log(b);
console.log(c);
