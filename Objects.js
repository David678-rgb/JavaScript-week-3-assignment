// Objects.js — simple object examples and fixes

// Student object
let student = {
    name: 'John Doe',
    age: 16,
    grade: 11,
    subjects: ['Math', 'Science', 'English']
};

console.log('student:', student);
console.log('student.name:', student.name);
console.log('student.age:', student.age);
console.log('student.grade:', student.grade);
console.log('student.subjects:', student.subjects);

// Product object (online store)
let product = {
    name: 'Laptop',
    price: 999.99,
    stock: 50,
    category: 'Electronics',
    sell: function (quantity) {
        if (typeof quantity !== 'number' || quantity <= 0) {
            console.warn('Invalid quantity to sell:', quantity);
            return false;
        }
        if (quantity > this.stock) {
            console.warn('Not enough stock to sell:', quantity);
            return false;
        }
        this.stock -= quantity;
        return true;
    }
};

console.log('product:', product);
console.log('product.name:', product.name);
console.log('product.price:', product.price);
console.log('product.category:', product.category);
console.log('Stock before selling:', product.stock);

// Sell 2 units
if (product.sell(2)) {
    console.log('Sold 2 units. Stock after selling:', product.stock);
} else {
    console.log('Sell operation failed. Stock remains:', product.stock);
}

// Car rental object
let car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2020,
    available: true,
    rentalPrice: 45, // dollars per day
    rent: function (days) {
        if (!this.available) {
            console.warn('Car not available for rent');
            return null;
        }
        if (typeof days !== 'number' || days <= 0) {
            console.warn('Invalid days for rent:', days);
            return null;
        }
        return this.rentalPrice * days;
    }
};

console.log('car:', car);
// Use 'brand' (not 'make')
console.log('car.brand:', car.brand);
console.log('car.model:', car.model);
console.log('car.year:', car.year);
console.log('car.rentalPrice:', car.rentalPrice);
console.log('Estimated rental for 3 days:', car.rent(3));
