// "GH₵ 45.00"
export function formatPrice(amount) {
    return "GH₵ " + Number(amount).toFixed(2);
}

// basket is a list of { bread, pieces }
export function basketTotal(basket) {
    return basket.reduce((sum, line) => sum + line.bread.price * line.pieces, 0);
}

// Keep the bread whose name contains the text (ignore capitals and extra spaces)
export function filterBread(list, text) {
    const searchText = text.trim().toLowerCase();

    if (!searchText) {
        return list;
    }

    return list.filter((bread) => bread.name.toLowerCase().includes(searchText));
}
