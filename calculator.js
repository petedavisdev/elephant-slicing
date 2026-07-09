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

function calculateTotalPrice() {
  const nItems = Number(inputs.nItems.value) || 0;
  const pricePerItem = Number(inputs.pricePerItem.value) || 0;

  inputs.totalPrice.value = nItems * pricePerItem;
}

inputs.nItems.addEventListener("input", calculateTotalPrice);
inputs.pricePerItem.addEventListener("input", calculateTotalPrice);
