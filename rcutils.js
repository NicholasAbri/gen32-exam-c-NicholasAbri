[1mdiff --git a/client/src/utils.js b/client/src/utils.js[m
[1mindex 31d065a..cbbbf0d 100644[m
[1m--- a/client/src/utils.js[m
[1m+++ b/client/src/utils.js[m
[36m@@ -1,14 +1,20 @@[m
 // "GH₵ 45.00"[m
 export function formatPrice(amount) {[m
[31m-    return "GH₵ " + amount;[m
[32m+[m[32m    return "GH₵ " + Number(amount).toFixed(2);[m
 }[m
 [m
 // basket is a list of { bread, pieces }[m
 export function basketTotal(basket) {[m
[31m-    return basket.reduce((sum, line) => sum + line.bread.price, 0);[m
[32m+[m[32m    return basket.reduce((sum, line) => sum + line.bread.price * line.pieces, 0);[m
 }[m
 [m
 // Keep the bread whose name contains the text (ignore capitals and extra spaces)[m
 export function filterBread(list, text) {[m
[31m-    return list.filter((bread) => bread.name.includes(text));[m
[32m+[m[32m    const searchText = text.trim().toLowerCase();[m
[32m+[m
[32m+[m[32m    if (!searchText) {[m
[32m+[m[32m        return list;[m
[32m+[m[32m    }[m
[32m+[m
[32m+[m[32m    return list.filter((bread) => bread.name.toLowerCase().includes(searchText));[m
 }[m
