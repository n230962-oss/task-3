// ======================================
// MODULE 1: VARIABLES
// ======================================

let food_items = "Masala Dosa";

let price = 250;

var quantity = 2;

const gstRate = 5;

const canteenName = "RGUKT Canteen";

let customerName = "";

let total = price * quantity;

let discount = total * 0.10;

let taxableAmount = total - discount;

let gst = taxableAmount * 0.05;

let finalBill = taxableAmount + gst;


function displayCanteen() {
    console.log(canteenName);
}


// ======================================
// VARIABLE SCOPE
// ======================================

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


// ======================================
// MODULE 2: FUNCTION TYPES
// ======================================

// Function Declaration

function calculateTotal(price, quantity) {

    return price * quantity;
}


// Function Expression

const calculateGST = function(amount) {

    return amount * gstRate / 100;
};


// Arrow Function

const calculateDiscount = amount => amount * 0.10;


// Function Declaration Test

function testDeclaration() {

    console.log(
        "Declaration: 100 x 2 =",
        calculateTotal(100, 2)
    );

    welcome();
}


// Function Without Parameters

function welcome() {

    console.log("Welcome to " + canteenName);
}


// Function Expression Test

function testExpression() {

    console.log(
        "GST on 500:",
        calculateGST(500)
    );
}


// Arrow Function Test

function testArrow() {

    console.log(
        "Discount on 500:",
        calculateDiscount(500)
    );
}


// Anonymous Function

function testAnonymous() {

    [1].forEach(function() {

        console.log("Anonymous function executed");

    });
}


// IIFE Function

function testIIFE() {

    (function() {

        console.log("Canteen Application Initialized");

    })();
}


(function() {

    console.log("Canteen Application Initialized");

})();
// ======================================
// MODULE 3: EVENTS
// ======================================

const eventButton =
    document.getElementById("eventButton");

const eventMessage =
    document.getElementById("eventMessage");


function showEvent(message) {

    eventMessage.textContent = message;

    console.log(message);
}


// Mouse Events

;[
    "click",
    "dblclick",
    "mouseover",
    "mouseout",
    "mousedown",
    "mouseup",
    "mousemove"
].forEach(function(type) {

    eventButton.addEventListener(type, function() {

        showEvent(type + " event detected");

        if (type === "mouseover" ||
            type === "mousedown") {

            this.style.backgroundColor = "pink";
            this.style.color = "black";
        }

        if (type === "mouseout" ||
            type === "mouseup") {

            this.style.backgroundColor = "black";
            this.style.color = "white";
        }

    });

});


// Keyboard Events

const search =
    document.getElementById("search");

;[
    "keydown",
    "keyup",
    "input"
].forEach(function(type) {

    search.addEventListener(type, function(event) {

        showEvent(
            type + ": " + (event.key || this.value)
        );

    });

});


// Form Input Events

const testName =
    document.getElementById("testName");

;[
    "focus",
    "blur",
    "change",
    "input"
].forEach(function(type) {

    testName.addEventListener(type, function() {

        showEvent("Name field: " + type);

    });

});


// Form Submission

document.getElementById("eventForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    showEvent(
        "Form submitted: " + testName.value
    );

});


// Window Events

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log("Page is ready");

    }
);


window.addEventListener("load", function() {

    console.log("Page loaded");

});


window.addEventListener("resize", function() {

    console.log("Window resized");

});


window.addEventListener("scroll", function() {

    // Scroll event detected

});
// ======================================
// MODULE 4: CUSTOM EVENTS
// ======================================

const triggerButton =
    document.getElementById("triggerButton");

const triggerMessage =
    document.getElementById("triggerMessage");


function showTrigger(message) {

    triggerMessage.textContent = message;

    console.log(message);
}


// DOM Event Property

triggerButton.onclick = function() {

    showTrigger("Trigger button clicked");

};


// Additional Event Listener

function listenerExample() {

    console.log("Additional click listener ran");
}


triggerButton.addEventListener(
    "click",
    listenerExample
);


// Remove Event Listener

document.getElementById("removeListener")
.addEventListener("click", function() {

    triggerButton.removeEventListener(
        "click",
        listenerExample
    );

    showTrigger(
        "Additional listener removed. Main click still works."
    );

});


// Programmatic Click

document.getElementById("autoAdd")
.addEventListener("click", function() {

    const firstFood =
        document.getElementById("add-0");

    if (firstFood) {

        firstFood.click();

        showTrigger(
            "First food item added using click()."
        );

    } else {

        showTrigger(
            "Clear the food search first."
        );
    }

});


// Custom Item Added Event

document.addEventListener(
    "itemAdded",
    function() {

        showTrigger(
            "Cart updated using dispatchEvent()."
        );

    }
);


// Custom Order Event

document.getElementById("customEvent")
.addEventListener("click", function() {

    document.dispatchEvent(
        new CustomEvent("orderPlaced", {

            detail: {
                orderId: 101,
                status: "Demo event"
            }

        })
    );

});


document.addEventListener(
    "orderPlaced",
    function(event) {

        showTrigger(
            "Custom event: " +
            event.detail.status +
            " (ID " +
            event.detail.orderId +
            ")"
        );

    }
);


// ======================================
// MODULE 5: POPUP BOXES
// ======================================

// Prompt Box

function popupbox() {

    const entered = prompt(
        "Enter your name:",
        customerName
    );

    if (entered !== null &&
        entered.trim() !== "") {

        customerName = entered.trim();

        document.getElementById("customerDisplay")
            .textContent =
            "Customer: " + customerName;

        console.log(customerName);

        return true;
    }

    return false;
}


// Confirm Box

function conf() {

    const result = confirm(
        "Do you want to place order?"
    );

    console.log(
        result ? "Order Confirmed" : "Order Cancelled"
    );

    document.getElementById("customerDisplay")
        .textContent =
        result
        ? "Confirmation demo: OK"
        : "Confirmation demo: Cancelled";
}


// Alert Box

function ale() {

    alert("Alert box demonstration!");
}
// ======================================
// FOOD MENU AND SHOPPING CART
// ======================================

const foods = [

    {
        name: "Masala Dosa",
        price: 50,
        image: "dosa.png"
    },

    {
        name: "Mutton Biryani",
        price: 250,
        image: "mutton.png"
    },

    {
        name: "Veg Fried Rice",
        price: 250,
        image: "fried.png"
    },

    {
        name: "Gobi Manchurian",
        price: 250,
        image: "GobiManchurian.png"
    }

];


// Shopping Cart

let cart = [];


// HTML Elements

const foodMenu =
    document.getElementById("foodMenu");

const cartItems =
    document.getElementById("cartItems");

const foodSearch =
    document.getElementById("foodSearch");


// Display Food Menu

function displayMenu(items) {

    foodMenu.innerHTML = "";

    items.forEach(function(food) {

        const index = foods.indexOf(food);

        foodMenu.innerHTML += `

            <div class="food-card">

                <img src="${food.image}"
                     alt="${food.name}">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button id="add-${index}"
                    onclick="addToCart(${index})">

                    Add to Cart

                </button>

            </div>

        `;

    });

}


// Add to Cart

function addToCart(index) {

    const existing = cart.find(
        item => item.index === index
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            index: index,
            quantity: 1

        });

    }

    document.getElementById("orderStatus")
        .textContent = "";

    updateCart();

    document.dispatchEvent(
        new Event("itemAdded")
    );

}


// Increase Quantity

function increaseQuantity(index) {

    const item = cart.find(
        item => item.index === index
    );

    if (item) {

        item.quantity++;

    }

    updateCart();

}


// Decrease Quantity

function decreaseQuantity(index) {

    const item = cart.find(
        item => item.index === index
    );

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(
                item => item.index !== index
            );

        }

    }

    updateCart();

}


// Remove Food Item

function removeItem(index) {

    cart = cart.filter(
        item => item.index !== index
    );

    updateCart();

}
// Bill and cart display
function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) =>
        sum + foods[item.index].price * item.quantity, 0);
    const discountAmount = subtotal * 0.10;
    const tax = (subtotal - discountAmount) * 0.05;
    const bill = subtotal - discountAmount + tax;

    cartItems.innerHTML = cart.length ? cart.map(item => `
        <div class="cart-row">
            <strong>${foods[item.index].name}</strong>
            <p>Quantity: ${item.quantity}</p>
            <button onclick="decreaseQuantity(${item.index})">−</button>
            <button onclick="increaseQuantity(${item.index})">+</button>
            <button onclick="removeItem(${item.index})">Remove</button>
        </div>`).join("") : "Your cart is empty.";
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = subtotal.toFixed(2);
    document.getElementById("discount").textContent = discountAmount.toFixed(2);
    document.getElementById("gst").textContent = tax.toFixed(2);
    const final = document.getElementById("finalBill");
    if (window.countUp && window.countUp.CountUp) {
        const counter = new window.countUp.CountUp(final, bill, {
            startVal: Number(final.textContent) || 0, decimalPlaces: 2
        });
        if (!counter.error) counter.start();
        else final.textContent = bill.toFixed(2);
    } else final.textContent = bill.toFixed(2);
}

foodSearch.addEventListener("input", function() {
    const query = this.value.toLowerCase().trim();
    displayMenu(foods.filter(food => food.name.toLowerCase().includes(query)));
});

document.getElementById("placeOrder").addEventListener("click", function() {
    const status = document.getElementById("orderStatus");
    if (!cart.length) {
        status.textContent = "Please add food to your cart first.";
        return;
    }
    if (!customerName && !popupbox()) return;
    if (confirm("Place your order?")) {
        status.textContent = "Order placed successfully, " + customerName + "!";
        cart = [];
        updateCart();
    } else status.textContent = "Order cancelled.";
});

displayMenu(foods);
updateCart();
if (typeof Rellax !== "undefined") new Rellax(".rellax");
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        if (confirm("Do you want to submit your feedback?")) {
            const name = document.getElementById("customerName").value;

            document.getElementById("customerDisplay").textContent =
                "Thank you, " + name + "! Feedback submitted in demo mode.";

            this.reset();
        }
    });