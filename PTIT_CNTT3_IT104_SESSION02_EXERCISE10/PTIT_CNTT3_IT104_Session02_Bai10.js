let products = [
    { name: "A", price: 100, discount: 0.1, quantity: 2 },
    { name: "B", price: 200, discount: 0.2, quantity: 1, bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 } },
    { name: "C", price: 300, discount: 0, quantity: 3, bulkDiscount: { minQuantity: 3, extraDiscount: 0.1 } },
]

function getOrderSummary(products) {
    let totalBeforeDiscount = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
        
    let totalDiscount = products.reduce((sum, product) => {
        let discount = product.discount * product.price * product.quantity;
        if (product.bulkDiscount && product.quantity >= product.bulkDiscount.minQuantity) {
            discount += product.bulkDiscount.extraDiscount * product.price * product.quantity;
        }
        return sum + discount;
    }, 0);

    let totalAfterDiscount = totalBeforeDiscount - totalDiscount;

    let details = products.map(product => {
        let totalDiscountRate = product.discount;
        if (product.bulkDiscount && product.quantity >= product.bulkDiscount.minQuantity) {
            totalDiscountRate += product.bulkDiscount.extraDiscount;
        }
        let finalPrice = Math.round(product.price * (1 - totalDiscountRate));
        let subtotal = finalPrice * product.quantity;
        return {
            name: product.name,
            finalPrice: finalPrice,
            quantity: product.quantity,
            subtotal: subtotal
        };
    });
    console.log(`Total before discount: ${totalBeforeDiscount}`);
    console.log(`Total after discount: ${totalAfterDiscount}`);
    console.log(details);
};


getOrderSummary(products);