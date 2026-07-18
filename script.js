const menuData = [
    // Breakfast
    { id: 1, name: "បាយសាច់ជ្រូកអាំងពិសេស", category: "breakfast", price: 2.50, desc: "បាយសាច់ជ្រូកអាំងឈ្ងុយៗ ថែមពងទាចៀន និងជ្រក់" },
    { id: 2, name: "គុយទាវភ្នំពេញ", category: "breakfast", price: 3.00, desc: "គុយទាវសាច់ជ្រូក ប្រហិត ថ្លើម និងក្រលៀន រសជាតិដិតដំ" },
    { id: 3, name: "គុយទាវសាច់គោ", category: "breakfast", price: 3.25, desc: "គុយទាវសាច់គោស្រស់ៗ ទឹកស៊ុបផ្អែមឆ្ងាញ់" },
    { id: 4, name: "នំបុ័ងខគោ", category: "breakfast", price: 2.75, desc: "នំបុ័ងស្រួយៗ ញ៉ាំជាមួយខគោខាប់ឈ្ងុយគ្រឿង" },

    // Daily Dishes
    { id: 5, name: "សម្លម្ជូរគ្រឿងសាច់គោ", category: "dishes", price: 4.50, desc: "សម្លម្ជូរគ្រឿងបែបខ្មែរពិតៗ ឆ្ងាញ់ដិតជាតិ" },
    { id: 6, name: "ឆាឡុកឡាក់សាច់គោ", category: "dishes", price: 5.00, desc: "សាច់គោឆាទន់ៗ ញ៉ាំជាមួយទឹកម្រេចក្រូចឆ្មាកំពត" },
    { id: 7, name: "ឆាក្ដៅសាច់មាន់ស្រែ", category: "dishes", price: 4.00, desc: "ឆាក្តៅមាន់ស្រែហឹរៗ ឈ្ងុយស្លឹកម្រះព្រៅ" },
    { id: 8, name: "មាន់ដុតសៀមរាប", category: "dishes", price: 12.00, desc: "មាន់ដុតមួយក្បាលពេញ ទឹកជ្រលក់ពិសេសប្រចាំហាង" },

    // Drinks
    { id: 9, name: "កាហ្វេទឹកដោះគោទឹកកក", category: "drinks", price: 1.50, desc: "កាហ្វេដិតឈ្ងុយបែបខ្មែរ លក់ដាច់បំផុត" },
    { id: 10, name: "កាហ្វេត្នោតស្រស់", category: "drinks", price: 1.75, desc: "ការបន្សំគ្នារវាងកាហ្វេ និងស្ករត្នោតខ្មែរឈ្ងុយប្លែកគេ" },
    { id: 11, name: "តែបៃតងទឹកដោះគោ", category: "drinks", price: 1.50, desc: "តែបៃតងឈ្ងុយស្រទន់ ផ្អែមល្មម" },
    { id: 12, name: "ផាសិនសូដា", category: "drinks", price: 1.50, desc: "ភេសជ្ជៈស្រឡះបំពង់ក ជូរអែមប្លែកអារម្មណ៍" },

    // Bakery & Desserts
    { id: 13, name: "នំក្រូសង់ប៊ឺស្រួយ", category: "bakery", price: 1.25, desc: "នំដុតបែបបារាំង ស្រួយក្រៅទន់ក្នុង ត្រូវគ្នានឹងកាហ្វេ" },
    { id: 14, name: "នំអាកោដូង", category: "bakery", price: 1.00, desc: "នំខ្មែរបុរាណចំហុយទន់ៗ ថែមដូងកោសឈ្ងុយៗ" },
    { id: 15, name: "នំចក្រច័ន្ទស្លឹកតយ", category: "bakery", price: 1.00, desc: "នំស្រទាប់ទន់ល្មើយ ធំក្លិនស្លឹកតយធម្មជាតិ" },
    { id: 16, name: "នំកងស្ករត្នោត", category: "bakery", price: 0.75, desc: "នំកងស្រួយៗ ស្រោបស្ករត្នោតរំងាស់ផ្អែមឈ្ងុយ" }
];

let cart = [];

function displayMenu(items) {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';
    
    items.forEach(item => {
        const itemHtml = `
            <div class="menu-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.desc}</p>
                </div>
                <div class="menu-meta">
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">កុម្ម៉ង់ (Add)</button>
                </div>
            </div>
        `;
        container.innerHTML += itemHtml;
    });
}

function filterCategory(category) {
    // Update button states
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if(category === 'all') {
        displayMenu(menuData);
    } else {
        const filtered = menuData.filter(item => item.category === category);
        displayMenu(filtered);
    }
}

function addToCart(id) {
    const item = menuData.find(p => p.id === id);
    const cartItem = cart.find(c => c.id === id);
    
    if(cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({...item, quantity: 1});
    }
    updateCart();
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const totalSection = document.getElementById('total-price-section');
    
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #7f8c8d; text-align: center;">មិនទាន់មានមុខម្ហូបក្នុងកន្ត្រកឡើយ</p>';
        totalSection.style.display = 'none';
        cartCount.innerText = '0';
        return;
    }
    
    totalSection.style.display = 'block';
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item-row">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    cartCount.innerText = count;
    cartTotal.innerText = total.toFixed(2);
}

function checkout() {
    if(cart.length === 0) {
        alert("សូមជ្រើសរើសមុខម្ហូបទៅក្នុងកន្ត្រកមុននឹងធ្វើការ Checkout!");
        return;
    }
    alert("ការកុម្ម៉ង់របស់អ្នកត្រូវបានកត់ត្រាទុក! ប្រព័ន្ធនឹងបញ្ជូនទៅកាន់ការទូទាត់ប្រាក់ (ABA / COD)។ សូមអរគុណ!");
    cart = [];
    updateCart();
}

// Initial load
window.onload = function() {
    displayMenu(menuData);
};
