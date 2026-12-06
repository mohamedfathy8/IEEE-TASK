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
const total = price * quantity;
console.log(total);

//Asynchronous
console.log('Start');
setTimeout(() => {console.log('Data')}, 2000);
console.log('End');

//map
const products = [{ name: "Laptop", price: 1000 } , { name: "Mouse", price: 50 }];
const a = products.map(product => product.name);

//filter
const b = products.filter(product => product.price < 100);

//reduce
const c = products.reduce((sum, product) => sum + product.price, 0);