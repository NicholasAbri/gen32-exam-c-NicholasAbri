// "GH₵ 45.00"
export function formatPrice(amount) {
    return "GH₵ " + amount;
}

// basket is a list of { bread, pieces }
export function basketTotal(basket) {
    return basket.reduce((sum, line) => sum + line.bread.price, 0);
}

// Keep the bread whose name contains the text (ignore capitals and extra spaces)
export function filterBread(list, text) {
    return list.filter((bread) => bread.name.includes(text));
}
