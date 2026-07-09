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

function calculateTotalPriceWithDiscount() {
  const totalPrice = Number(inputs.totalPrice.value) || 0;
  const discountPercentage = Number(inputs.discountPercentage.value) || 0;

  inputs.totalPriceWithDiscount.value = totalPrice * (1 - discountPercentage / 100);
}

function calculateTotalPrice() {
  const nItems = Number(inputs.nItems.value) || 0;
  const pricePerItem = Number(inputs.pricePerItem.value) || 0;

  inputs.totalPrice.value = nItems * pricePerItem;

  calculateTotalPriceWithDiscount();
}

function calculateTotalPriceWithTaxAndDiscount () {
  const totalPriceWithDiscount = Number(inputs.totalPriceWithDiscount.value) || 0;
  const taxRate = Number(inputs.taxPercentage.value) || 0;
  const totalPriceWithDiscountAndTax = totalPriceWithDiscount * (1 + taxRate);
  inputs.totalPriceWithTaxAndDiscount.value = totalPriceWithDiscountAndTax;
}

inputs.nItems.addEventListener("input", calculateTotalPrice);
inputs.pricePerItem.addEventListener("input", calculateTotalPrice);
inputs.discountPercentage.addEventListener("input", calculateTotalPriceWithDiscount);
inputs.totalPriceWithDiscount.addEventListener("input", calculateTotalPriceWithTaxAndDiscount);
inputs.taxPercentage.addEventListener("input", calculateTotalPriceWithTaxAndDiscount);
