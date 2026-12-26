// Variables: var, let and const
let food_items;
let price = 250;
var quantity;
const gstRate = 5;
const canteenName = "RGUKT Canteen";
let count = 0;
let total = 0;
let customerName = "";
const cart = {};

function displayCanteen() {
    console.log(canteenName);
}

// Module 1: global, function, block and lexical scope
function exploreScope() {
    var canteen = canteenName;
    let bill = 500;
    console.log("Global:", canteenName);
    console.log("Function scope:", canteen, bill);
    if (true) {
        let discount = 50;
        const gst = 5;
        console.log("Block scope:", discount, gst);
    }
    function displayTotal() {
        console.log("Lexical scope:", bill);
    }
    displayTotal();
}

// Module 2: function types
function calculateTotal(price, quantity) {
    return price * quantity;
}
const calculateGST = function(amount) {
    return amount * gstRate / 100;
};
const calculateDiscount = amount => amount * 0.10;

function testDeclaration() {
    console.log("Declaration: 100 x 2 =", calculateTotal(100, 2));
    console.log("Without parameters:");
    welcome();
}
function welcome() {
    console.log("Welcome to " + canteenName);
}
function testExpression() {
    console.log("GST on 500:", calculateGST(500));
}
function testArrow() {
    console.log("Discount on 500:", calculateDiscount(500));
}
function testAnonymous() {
    [1].forEach(function() { console.log("Anonymous function executed"); });
}
function testIIFE() {
    (function() { console.log("Canteen Application Initialized"); })();
}
(function() { console.log("Canteen Application Initialized"); })();

// Module 3: mouse, keyboard, form and window events
const eventButton = document.getElementById("eventButton");
const eventMessage = document.getElementById("eventMessage");
function showEvent(message) {
    eventMessage.textContent = message;
    console.log(message);
}
["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "mousemove"].forEach(function(type) {
    eventButton.addEventListener(type, function() {
        showEvent(type + " event detected");
        if (type === "mouseover" || type === "mousedown") this.style.backgroundColor = "pink";
        if (type === "mouseout" || type === "mouseup") this.style.backgroundColor = "black";
    });
});
const search = document.getElementById("search");
["keydown", "keyup", "input"].forEach(function(type) {
    search.addEventListener(type, function(event) {
        showEvent(type + ": " + (event.key || this.value));
    });
});
const testName = document.getElementById("testName");
["focus", "blur", "change", "input"].forEach(function(type) {
    testName.addEventListener(type, function() { showEvent("Name field: " + type); });
});
document.getElementById("eventForm").addEventListener("submit", function(event) {
    event.preventDefault();
    showEvent("Form submitted: " + testName.value);
});
document.addEventListener("DOMContentLoaded", function() { console.log("Page is ready"); });
window.addEventListener("load", function() { console.log("Page loaded"); });
window.addEventListener("resize", function() { console.log("Window resized"); });
window.addEventListener("scroll", function() { /* Scroll event detected */ });

// Module 4: event handling and programmatic triggers
const triggerButton = document.getElementById("triggerButton");
const triggerMessage = document.getElementById("triggerMessage");
function showTrigger(message) {
    triggerMessage.textContent = message;
    console.log(message);
}
// DOM event property
triggerButton.onclick = function() { showTrigger("Trigger button clicked"); };
function listenerExample() { console.log("Additional click listener ran"); }
triggerButton.addEventListener("click", listenerExample);
document.getElementById("removeListener").addEventListener("click", function() {
    triggerButton.removeEventListener("click", listenerExample);
    showTrigger("Additional listener removed. The main click still works.");
});
document.getElementById("autoAdd").addEventListener("click", function() {
    document.getElementById("add-0").click();
    showTrigger("First food item added using click().");
});
document.addEventListener("itemAdded", function() {
    showTrigger("Cart updated using dispatchEvent().");
});
document.getElementById("customEvent").addEventListener("click", function() {
    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: { orderId: 101, status: "Demo event" }
    }));
});
document.addEventListener("orderPlaced", function(event) {
    showTrigger("Custom event: " + event.detail.status + " (ID " + event.detail.orderId + ")");
});

// Module 5: popup boxes
function popupbox() {
    const entered = prompt("Enter your name:", customerName);
    if (entered !== null && entered.trim() !== "") {
        customerName = entered.trim();
        document.getElementById("customerDisplay").textContent = "Customer: " + customerName;
        console.log(customerName);
        return true;
    }
    return false;
}
function conf() {
    const result = confirm("Do you want to place order?");
    console.log(result ? "Order Confirmed" : "Order Cancelled");
    document.getElementById("customerDisplay").textContent = result ? "Confirmation demo: OK" : "Confirmation demo: Cancelled";
}
function ale() {
    alert("Alert box demonstration!");
}

// Food menu and shopping cart
// Prices match the four original cards; add a fifth item for the lab.
const foods = [
    { name: "Masala Dosa", price: 50, image: "dosa.png" },
    { name: "Mutton Biryani", price: 250, image: "mutton.png" },
    { name: "Gobi Manchurian", price: 80, image: "GobiManchurian.png" },
    { name: "Chicken Biryani", price: 200, image: "images.png" },
    { name: "Veg Fried Rice", price: 100, image: "fried.png" }
];
const menu = document.getElementById("foodMenu");
foods.forEach(function(food, index) {
    const card = document.createElement("article");
    card.className = "food-card";
    card.innerHTML = (food.image ? '<img src="' + food.image + '" alt="' + food.name + '">' : '') +
        '<h3>' + food.name + '</h3><p>Price: ₹' + food.price + '</p>' +
        '<label>Quantity <input type="number" min="1" max="99" value="1" id="qty-' + index + '"></label>' +
        '<button id="add-' + index + '">Add to Cart</button>';
    menu.appendChild(card);
    document.getElementById("qty-" + index).addEventListener("change", function() {
        console.log("Quantity changed for " + food.name + ": " + this.value);
    });
    document.getElementById("add-" + index).addEventListener("click", function() {
        const qty = Number(document.getElementById("qty-" + index).value);
        if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
            alert("Enter a quantity from 1 to 99.");
            return;
        }
        addToCart(index, qty);
    });
});
function addToCart(index, qty) {
    cart[index] = (cart[index] || 0) + qty;
    updateCart();
    document.dispatchEvent(new Event("itemAdded"));
}
function updateCart() {
    count = 0;
    total = 0;
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    Object.keys(cart).forEach(function(index) {
        const food = foods[index];
        const qty = cart[index];
        const subtotal = calculateTotal(food.price, qty);
        count += qty;
        total += subtotal;
        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = '<strong>' + food.name + '</strong> — ₹' + food.price +
            ' × ' + qty + ' = ₹' + subtotal +
            '<br><button data-action="minus" data-id="' + index + '">−</button>' +
            '<button data-action="plus" data-id="' + index + '">+</button>' +
            '<button data-action="remove" data-id="' + index + '">Remove Item</button>';
        cartItems.appendChild(row);
    });
    if (count === 0) cartItems.textContent = "Your cart is empty.";
    const discount = calculateDiscount(total);
    const gst = calculateGST(total - discount);
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("finalBill").textContent = (total - discount + gst).toFixed(2);
}
document.getElementById("cartItems").addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const index = button.dataset.id;
    if (button.dataset.action === "plus") cart[index]++;
    if (button.dataset.action === "minus") cart[index]--;
    if (button.dataset.action === "remove" || cart[index] <= 0) delete cart[index];
    updateCart();
});
document.getElementById("foodSearch").addEventListener("input", function() {
    const query = this.value.toLowerCase();
    document.querySelectorAll(".food-card").forEach(function(card, index) {
        card.style.display = foods[index].name.toLowerCase().includes(query) ? "" : "none";
    });
});
document.getElementById("placeOrder").addEventListener("click", function() {
    if (count === 0) { alert("Add food to your cart first."); return; }
    if (!popupbox()) return;
    if (confirm("Do you want to place this order?")) {
        document.getElementById("orderStatus").textContent = "Order placed for " + customerName + "!";
        Object.keys(cart).forEach(function(key) { delete cart[key]; });
        updateCart();
        alert("Order placed successfully!");
    } else {
        document.getElementById("orderStatus").textContent = "Order cancelled.";
    }
});
updateCart();

// On-page demonstrations: these examples do not change the real shopping cart.
function showDemo(targetId, title, explanation, code, result) {
    const panel = document.getElementById(targetId);
    panel.textContent = "";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const description = document.createElement("p");
    description.textContent = explanation;
    const sample = document.createElement("pre");
    sample.textContent = code;
    const output = document.createElement("p");
    output.className = "demo-result";
    output.textContent = "Output: " + result;
    panel.append(heading, description, sample, output);
}
const variableExamples = {
    var: function() {
        var foodPrice = 250;
        var qty = 2;
        return ["var", "var can store a food price and quantity inside a function. It can be reassigned.",
            'var foodPrice = 250;\nvar qty = 2;\nvar subtotal = foodPrice * qty;',
            "250 × 2 = ₹" + (foodPrice * qty)];
    },
    let: function() {
        let cartCount = 0;
        cartCount = cartCount + 2;
        return ["let", "let stores a changing cart quantity. Adding two items increases the count.",
            'let cartCount = 0;\ncartCount = cartCount + 2;', "Cart count = " + cartCount];
    },
    const: function() {
        const rate = gstRate;
        const bill = 500;
        return ["const", "const stores a fixed GST rate. Use it to calculate tax on a bill.",
            'const gstRate = 5;\nconst bill = 500;\nconst gst = bill * gstRate / 100;',
            "GST = 500 × 5 / 100 = ₹" + (bill * rate / 100)];
    },
    global: function() {
        const sampleCart = { total: 0 };
        function add(price) { sampleCart.total += price; }
        add(250); add(80);
        return ["Global scope", "The project uses the outer cart total inside functions. Here is a separate example so your cart is unchanged.",
            'let total = 0; // outside the function\nfunction add(price) { total += price; }\nadd(250);\nadd(80);',
            "250 + 80 = ₹" + sampleCart.total];
    },
    function: function() {
        function bill(price, qty) { let subtotal = price * qty; return subtotal; }
        return ["Function scope", "The subtotal is local to the bill function. It calculates the cost of two items.",
            'function bill(price, qty) {\n    let subtotal = price * qty;\n    return subtotal;\n}\nbill(250, 2);',
            "Subtotal = ₹" + bill(250, 2)];
    },
    block: function() {
        let discount = 0;
        if (500 >= 500) { const rate = 0.10; discount = 500 * rate; }
        return ["Block scope", "A let or const declared inside a block is available only in that block. This example calculates a discount.",
            'let discount = 0;\nif (500 >= 500) {\n    const rate = 0.10;\n    discount = 500 * rate;\n}',
            "Discount = ₹" + discount];
    },
    lexical: function() {
        function bill() { const price = 250; function subtotal() { return price * 2; } return subtotal(); }
        return ["Lexical scope", "An inner function can access variables from its outer function. Here it reads the food price.",
            'function bill() {\n    const price = 250;\n    function subtotal() { return price * 2; }\n    return subtotal();\n}\nbill();',
            "Subtotal = ₹" + bill()];
    }
};
const functionExamples = {
    declaration: function() {
        return ["Function declaration", "calculateTotal() multiplies the food price by the selected quantity.",
            'function calculateTotal(price, quantity) {\n    return price * quantity;\n}\ncalculateTotal(250, 2);',
            "250 × 2 = ₹" + calculateTotal(250, 2)];
    },
    expression: function() {
        return ["Function expression", "calculateGST() calculates 5% GST on the amount after discount.",
            'const calculateGST = function(amount) {\n    return amount * 5 / 100;\n};\ncalculateGST(450);',
            "450 × 5% = ₹" + calculateGST(450).toFixed(2)];
    },
    arrow: function() {
        return ["Arrow function", "calculateDiscount() applies a 10% discount to the subtotal.",
            'const calculateDiscount = amount => amount * 0.10;\ncalculateDiscount(500);',
            "500 × 10% = ₹" + calculateDiscount(500)];
    },
    anonymous: function() {
        let result = 0;
        [50, 250, 80].forEach(function(price) { result += price; });
        return ["Anonymous function", "An unnamed callback can process each food price in a list.",
            'let total = 0;\n[50, 250, 80].forEach(function(price) {\n    total += price;\n});',
            "50 + 250 + 80 = ₹" + result];
    },
    iife: function() {
        const result = (function() { return "Welcome to " + canteenName; })();
        return ["IIFE", "An immediately invoked function expression runs as soon as it is defined. It can initialize the canteen.",
            '(function() {\n    return "Welcome to " + canteenName;\n})();', result];
    }
};
document.querySelectorAll("[data-variable]").forEach(function(button) {
    button.addEventListener("click", function() {
        showDemo("variableOutput", ...variableExamples[this.dataset.variable]());
    });
});
document.querySelectorAll("[data-function]").forEach(function(button) {
    button.addEventListener("click", function() {
        showDemo("functionOutput", ...functionExamples[this.dataset.function]());
    });
});
