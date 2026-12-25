/* 
test case 1:
const orderTotal = 42;
const distanceKm = 6;
const isMember = false; 
*/
PS C:\Users\Mariko\OneDrive\Desktop\10X> node .\delivery.js
Free delivery?: false
Your order total: 42
Delivery price: 6
Total to pay: 48

/* 
test case 2:
const orderTotal = 42;
const distanceKm = 6;
const isMember = true; 
*/
PS C:\Users\Mariko\OneDrive\Desktop\10X> node .\delivery.js
Free delivery?: true
Your order total: 42
No delivery fee
Total to pay: 42

/* 
test case 3:
const orderTotal = 420;
const distanceKm = 6;
const isMember = true; 
*/
PS C:\Users\Mariko\OneDrive\Desktop\10X> node .\delivery.js
Free delivery?: true
Your order total: 420
No delivery fee
Total to pay: 420

/* 
test case 4:
const orderTotal = 38;
const distanceKm = 6;
const isMember = true; 
*/
PS C:\Users\Mariko\OneDrive\Desktop\10X> node .\delivery.js
Free delivery?: true
Your order total: 38
No delivery fee
Total to pay: 38

/* 
test case 5:
const orderTotal = 20;
const distanceKm = 11;
const isMember = true; 
*/
PS C:\Users\Mariko\OneDrive\Desktop\10X> node .\delivery.js
Free delivery?: true
Your order total: 20
No delivery fee
Total to pay: 20


// Error i got while working on this hw was a TypeError
TypeError: Assignment to constant variable.
    at Object.<anonymous> (C:\Users\Mariko\OneDrive\Desktop\10X\delivery.js:11:14)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47
