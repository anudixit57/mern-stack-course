// use of filter method 
// print product price i.e greater than 50.
// then we use filter.
const products = [
    //Electronics
    {id: 1, name: "Laptop", category: "Electronics", price:1200, instock: true},
    {id: 2, name: "Headphones", category: "Electronics", price:200, instock: true},
    {id: 3, name: "smartphone", category: "Electronics", price:800, instock: false},
    {id: 4, name: "Monitor", category: "Electronics", price:300, instock: true},
    {id: 5, name: "keyboard", category: "Electronics", price:75, instock: true},

    // Home Goods
    {id: 6, name: "Desk lamp", category: "Home Gooods", price:35, instock: true},
    {id: 7, name: "Scented candle", category: "Home Goods", price:15, instock: true},
    {id: 8, name: "picture Frame", category: "Home Goods", price:22, instock: false},
    
];
//const newProduct = products.filter((product)=>product.price>50)
//console.log(newProduct);
const newProduct = products.filter((product)=>product.price>50).sort((a,b)=>b.price-a.price);// it sort in decending order.
console.log(newProduct);
const newProduct_1 = products.map((product)=> ({name:product.name, price:product.price})) // it returns only name and price of the products.
console.log(newProduct_1);
const newproduct_2 = products.filter((product)=>product.price>50).sort((a,b)=>b.price-a.price).map((product)=>({name:product.name,price:product.price}));
console.log(newproduct_2);

// if you want to print only products name and price.
// then we use map(it modifies the existing products into a new product).


// print sum of total prices of given products.
// reduce
// accumulator = sum = 0,
// accumuator = 1400
const totalPrice = products.reduce((accumulator,currentValue)=>{
    //return accumulator+currentValue.price;
    if(currentValue.instock)
    return accumulator+currentValue.price;
    else
    return accumulator    

},0);

console.log(totalPrice); // output is 2647
