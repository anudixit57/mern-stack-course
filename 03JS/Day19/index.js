/*const j1 = {
    name: "Rohit",
    age: 30,
    address: "dwarka",
    c: undefined
}

//convert to json

const jsonFormat = JSON.stringify(j1);
console.log(jsonFormat);*/



/*const jsonFormat = `{
"name":"Rohit",
"age":30,
"address":"dwarka"
}`;

//java script object

const jsObject = JSON.parse(jsonFormat);
console.log(jsObject);*/




// Zomato application

const orderDetail={
    orderId: 123123,
    food:["pizza","biryani","coke"],
    cost: 620,
    customer_name: "Rohit",
    customer_location: "Dwarka",
    restaurant_location: "Delhi"
}

function placedOrder(orderDetail,callback){
    console.log(`${orderDetail.cost} payment is in progress`);

    setTimeout(()=>{
        console.log("payment is received and order get paced");
        orderDetail.status = true;
        callback(orderDetail);
    },3000)
}

function preparingOrder(orderDetail,callback){
    console.log("your food preparation started");

    setTimeout(()=>{
        console.log("your order is now prepared");// this shows after 3sec.
        callback();
    },3000);
}

function pickupOrder(callback){
    console.log("Delivery boy is on way to pickup order");

    setTimeout(()=>{
        console.log("I have picked up the order");
        callback();
    },3000);
}

function deliveryOrder(){
    console.log("I am on my way to deliver order");

    setTimeout(()=>{
        console.log("order delivered successfully");
    },3000);
}

//placedOrder();
//preparingOrder();

//or 

//placedOrder(preparingOrder(pickupOrder));

//or

// this is called callback hell(callback ke andar callback and so on.)
placedOrder(orderDetail,(orderDetail)=>{
    preparingOrder(orderDetail,()=>{
        pickupOrder(()=>{
            deliveryOrder();
        });
    });
});


placedOrder(orderDetail)
.then((orderDetail)=>preparingOrder(orderDetail))
.then((orderDetail)=>pickupOrder(orderDetail))
.then((orderDetail)=>deliveryOrder(orderDetail))
