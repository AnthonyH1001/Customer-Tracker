//Step 2
let customers = [
    {name:"Alice",email:"alice@gmail.com",purchases:["Laptop","Mouse","Keyboard"]},
    {name:"Bob",email:"bob@gmail.com",purchases:["Phone","Headphones"]},
    {name:"David",email:"david@gmail.com",purchases:["Tablet","Stylus","Case"]}
]
console.log(customers)
//Step 3
let newcustomer = {name:"carl",
    email:"carl@gmail.com",
    purchases:["Monitor","Webcam"]
};
customers.push(newcustomer)
//Step 4
customers[1].email = "bobsmith@gmail.com";
customers[1].purchases.push("Charger")
//Step 5
customers.forEach((customer, index)=>{
    console.log(`Customers ${index + 1}: ${customer.name}`)
    console.log(`Email: ${customer.email}`)
    console.log(`Total Purchases: ${customer.purchases.length}`)
    console.log(`Purhcase History: ${customer.purchases.join(",")}`)
})