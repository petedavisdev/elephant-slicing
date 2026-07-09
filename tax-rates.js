function getTaxRate(state) {
    if (state === "UT") {
        return 0.0685;
    } else if (state === "NV") {
        return 0.08;
    } else if (state === "TX") {
        return 0.0625;
    } else if (state === "AL") {
        return 0.04;
    } else if (state === "CA") {
        return 0.0825;
    }
}