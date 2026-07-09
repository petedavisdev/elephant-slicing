function getDiscountRate (subtotal) {
    if (subtotal >= 1000) {
        return 0.03;
    } else if (subtotal >= 5000) {
        return 0.05;
    } else if (subtotal >= 7000) {
        return 0.07;
    } else if (subtotal >= 10000) {
        return 0.1;
    } else if (subtotal >= 50000) {
        return 0.15;
    }
}