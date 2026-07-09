console.log("Hello World");

const inputs = {
  nItems: document.getElementById("n-items"),
  pricePerItem: document.getElementById("price-per-item"),
  discountPercentage: document.getElementById("discount-percentage"),
  state: document.getElementById("state"),
  taxPercentage: document.getElementById("tax-percentage"),
  totalPrice: document.getElementById("total-price"),
  totalPriceWithDiscount: document.getElementById("total-price-with-discount"),
  totalPriceWithTaxAndDiscount: document.getElementById(
    "total-price-with-tax-and-discount",
  ),
};

// TODO: Calculate subtotal

// TODO: Calculate subtotal with discount

// TODO: Calculate total (with tax and discount)

const values = Object.fromEntries(
  Object.entries(inputs).map(([key, el]) => [key, el.value]),
);

console.log(values);
