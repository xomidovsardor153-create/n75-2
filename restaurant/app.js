/**
 * ========================================================
 * RESTAURANT AI ASSISTANT & ADMIN PANEL JS
 * Local Storage Persisted Database, Conversational Ordering State Machine,
 * Dynamic Menu Loading and Admin Dashboard.
 * ========================================================
 */

// Default Menu Data
const DEFAULT_MENU = [
  {
    id: "dish_1",
    name: "Margherita Pizza",
    category: "pizza",
    description: "Klassik italyan pizzasi, premium mozzarella pishlog'i va xushbo'y oregano bilan.",
    ingredients: "Mozzarella, Pomidor sousi, Pomidor, Oregano, Zaytun yog'i",
    allergens: "Glyuten, Sut mahsulotlari",
    calories: 850,
    weight: 450,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60",
    price: 65000,
    available: true,
    cooking_time: 15,
    spicy_level: 0,
    discount: 0
  },
  {
    id: "dish_2",
    name: "Spicy Beef Pizza",
    category: "pizza",
    description: "Achchiq mol go'shti, jalapeno qalampiri va achchiq pomidor sousi bilan tayyorlangan olovli pizza.",
    ingredients: "Mozzarella, Pomidor sousi, Achchiq mol go'shti, Jalapeno, Piyoz",
    allergens: "Glyuten, Sut mahsulotlari",
    calories: 950,
    weight: 480,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60",
    price: 85000,
    available: true,
    cooking_time: 15,
    spicy_level: 2,
    discount: 0
  },
  {
    id: "dish_3",
    name: "Mexican Pizza",
    category: "pizza",
    description: "Makkajo'xori, bulg'or qalampiri, pomidor va o'rtacha achchiq chili sousi bilan meksikacha ta'm.",
    ingredients: "Mozzarella, Chili sousi, Bulg'or qalampiri, Makkajo'xori, Zaytun, Pomidor",
    allergens: "Glyuten, Sut mahsulotlari",
    calories: 900,
    weight: 470,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop&q=60",
    price: 80000,
    available: true,
    cooking_time: 15,
    spicy_level: 2,
    discount: 10
  },
  {
    id: "dish_4",
    name: "Cheeseburger",
    category: "burger",
    description: "Yumshoq bulochka, sharbatli mol go'shti kotleti, erigan cheddor pishlog'i va maxsus sous.",
    ingredients: "Mol go'shti kotleti, Cheddor, Marinadlangan bodring, Salb bargi, Maxsus sous, Bulochka",
    allergens: "Glyuten, Sut mahsulotlari, Kunjut",
    calories: 620,
    weight: 220,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
    price: 42000,
    available: true,
    cooking_time: 10,
    spicy_level: 0,
    discount: 15
  },
  {
    id: "dish_5",
    name: "Spicy Burger",
    category: "burger",
    description: "Jalapeno qalampiri va o'ta achchiq chili sousi bilan tayyorlangan olovli burger.",
    ingredients: "Mol go'shti kotleti, Jalapeno, Cheddor, Achchiq chili sousi, Piyoz, Bulochka",
    allergens: "Glyuten, Sut mahsulotlari",
    calories: 650,
    weight: 230,
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=60",
    price: 45000,
    available: true,
    cooking_time: 10,
    spicy_level: 2,
    discount: 0
  },
  {
    id: "dish_6",
    name: "Chili Lavash",
    category: "lavash",
    description: "Yumshoq yupqa xamirga o'ralgan lazzatli go'sht va achchiq qalampir sousi uyg'unligi.",
    ingredients: "Mol go'shti, Yupqa xamir (lavash), Pomidor, Chips, Chili sousi, Bodring",
    allergens: "Glyuten",
    calories: 700,
    weight: 300,
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=500&auto=format&fit=crop&q=60",
    price: 38000,
    available: true,
    cooking_time: 8,
    spicy_level: 2,
    discount: 0
  },
  {
    id: "dish_7",
    name: "Greek Salad",
    category: "salat",
    description: "Estetik va barra sabzavotlar, Feta pishlog'i va xushbo'y zaytun yog'i bilan vegetarianlar uchun ajoyib salat.",
    ingredients: "Bodring, Pomidor, Feta pishlog'i, Qora zaytun, Zaytun yog'i, Qizil piyoz",
    allergens: "Sut mahsulotlari",
    calories: 250,
    weight: 200,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60",
    price: 28000,
    available: true,
    cooking_time: 5,
    spicy_level: 0,
    discount: 0
  },
  {
    id: "dish_8",
    name: "French Fries",
    category: "desert", // side dish, but categorised under desert/sides
    description: "Qarsildoq oltinrang kartoshka fri, saralangan tuz va ketchup bilan.",
    ingredients: "Kartoshka, O'simlik yog'i, Tuz",
    allergens: "Yo'q",
    calories: 320,
    weight: 150,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60",
    price: 18000,
    available: true,
    cooking_time: 5,
    spicy_level: 0,
    discount: 0
  },
  {
    id: "dish_9",
    name: "Coca-Cola 1L",
    category: "ichimlik",
    description: "Salqinlantiruvchi klassik gazlangan ichimlik.",
    ingredients: "Suv, Shakar, Gaz, Maxsus aromatizator",
    allergens: "Yo'q",
    calories: 140,
    weight: 1000,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60",
    price: 12000,
    available: true,
    cooking_time: 1,
    spicy_level: 0,
    discount: 0
  },
  {
    id: "dish_10",
    name: "Chocolate Souffle",
    category: "desert",
    description: "Issiq shokoladli vulqon pirogi, ichidan oqib chiquvchi shokolad sousi bilan.",
    ingredients: "Shokolad, Un, Tuxum, Shakar, Zaytun yog'i",
    allergens: "Tuxum, Glyuten, Sut mahsulotlari",
    calories: 450,
    weight: 120,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60",
    price: 25000,
    available: true,
    cooking_time: 12,
    spicy_level: 0,
    discount: 0
  }
];

// App State Variables
let menu = [];
let cart = [];
let orders = [];
let currentAdminTab = 'dashboard';
let currentActiveView = 'customer';

// Conversational Ordering State Machine
const ChatState = {
  IDLE: 'idle',
  ASK_DISH: 'ask_dish',
  ASK_QTY: 'ask_qty',
  ASK_ADDRESS: 'ask_address',
  ASK_PHONE: 'ask_phone',
  ASK_PAYMENT: 'ask_payment',
  CONFIRMATION: 'confirmation'
};

let chatbotState = {
  state: ChatState.IDLE,
  tempOrder: {
    items: [], // Array of { dishId, quantity }
    address: '',
    phone: '',
    paymentMethod: ''
  },
  pendingDish: null // When user types "cheeseburger" but we need to ask for quantity
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadDatabase();
  renderMenu();
  updateCartUI();
  updateAdminUI();
  
  // Lucide Icons initialization
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// Load data from LocalStorage or Load Default data
function loadDatabase() {
  const localMenu = localStorage.getItem('ai_restaurant_menu');
  const localOrders = localStorage.getItem('ai_restaurant_orders');
  
  if (localMenu) {
    menu = JSON.parse(localMenu);
  } else {
    menu = [...DEFAULT_MENU];
    localStorage.setItem('ai_restaurant_menu', JSON.stringify(menu));
  }
  
  if (localOrders) {
    orders = JSON.parse(localOrders);
  } else {
    orders = [];
    localStorage.setItem('ai_restaurant_orders', JSON.stringify(orders));
  }
}

// Save Database changes
function saveMenuToStorage() {
  localStorage.setItem('ai_restaurant_menu', JSON.stringify(menu));
}

function saveOrdersToStorage() {
  localStorage.setItem('ai_restaurant_orders', JSON.stringify(orders));
}

// Switch view between Customer and Admin Panel
function switchView(view) {
  currentActiveView = view;
  document.getElementById('customerView').classList.toggle('active', view === 'customer');
  document.getElementById('adminView').classList.toggle('active', view === 'admin');
  
  document.getElementById('customerTabBtn').classList.toggle('active', view === 'customer');
  document.getElementById('adminTabBtn').classList.toggle('active', view === 'admin');
  
  if (view === 'admin') {
    updateAdminUI();
  }
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Switch tabs inside Admin Panel
function switchAdminTab(tab) {
  currentAdminTab = tab;
  
  const tabs = ['dashboard', 'orders', 'menu'];
  tabs.forEach(t => {
    document.getElementById(`tab${capitalizeFirst(t)}`).classList.toggle('active', t === tab);
    document.getElementById(`btnAdmin${capitalizeFirst(t)}`).classList.toggle('active', t === tab);
  });
  
  if (tab === 'dashboard') {
    renderDashboardStats();
    renderRecentOrders();
  } else if (tab === 'orders') {
    renderOrdersManager();
  } else if (tab === 'menu') {
    renderAdminMenuTable();
  }
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function capitalizeFirst(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Show custom non-blocking alert notification
function showAlert(message, type = 'success') {
  const alert = document.getElementById('alertDialog');
  alert.innerHTML = `
    <div style="display:flex; align-items:center; gap: 0.8rem;">
      <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}" style="color: ${type === 'success' ? 'var(--gold-primary)' : 'var(--red-accent)'};"></i>
      <span style="font-size:0.88rem; font-weight:500;">${message}</span>
    </div>
  `;
  alert.style.display = 'block';
  if (window.lucide) {
    window.lucide.createIcons();
  }
  
  setTimeout(() => {
    alert.style.display = 'none';
  }, 3500);
}

/* ========================================================
 * CLIENT VIEW LOGIC (MENU & CART)
 * ======================================================== */

// Render items into menu grid
function renderMenu(filterCategory = 'all') {
  const grid = document.getElementById('menuItemsGrid');
  grid.innerHTML = '';
  
  const filtered = filterCategory === 'all' 
    ? menu.filter(item => item.available)
    : menu.filter(item => item.available && item.category === filterCategory);
    
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 3rem; color:var(--text-secondary);">Mavjud taomlar topilmadi.</div>`;
    return;
  }
  
  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-item-card';
    
    let spicyIcons = '';
    if (item.spicy_level > 0) {
      spicyIcons = `<span class="item-spicy-badge"><i data-lucide="flame" style="width:12px; height:12px;"></i> Achchiq</span>`;
    }
    
    let discountBadge = '';
    let priceHTML = `<span class="item-price">${formatMoney(item.price)}</span>`;
    
    if (item.discount > 0) {
      const discountedPrice = item.price * (1 - item.discount / 100);
      discountBadge = `<span style="position:absolute; top:10px; left:10px; background:var(--gold-gradient); color:var(--black); font-size:0.7rem; font-weight:700; padding:0.25rem 0.5rem; border-radius:10px;">-${item.discount}%</span>`;
      priceHTML = `
        <div style="display:flex; flex-direction:column;">
          <span style="text-decoration:line-through; font-size:0.75rem; color:var(--text-muted);">${formatMoney(item.price)}</span>
          <span class="item-price">${formatMoney(discountedPrice)}</span>
        </div>
      `;
    }
    
    card.innerHTML = `
      <div class="item-img-wrap">
        <img src="${item.image}" alt="${item.name}">
        ${spicyIcons}
        ${discountBadge}
      </div>
      <div class="item-info">
        <div class="item-header">
          <h4 class="item-name">${item.name}</h4>
        </div>
        <p class="item-desc">${item.description}</p>
        <div class="item-meta">
          <span><i data-lucide="weight" style="width:11px; height:11px; display:inline; vertical-align:middle; margin-right:3px;"></i>${item.weight} g</span>
          <span><i data-lucide="clock" style="width:11px; height:11px; display:inline; vertical-align:middle; margin-right:3px;"></i>${item.cooking_time} daq</span>
        </div>
        <div class="item-footer">
          ${priceHTML}
          <button class="add-cart-btn" onclick="addToCart('${item.id}')" title="Savatchaga qo'shish">
            <i data-lucide="plus" style="width:16px; height:16px;"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Filter category button handling
function filterMenu(category) {
  const buttons = document.querySelectorAll('.menu-filter-btn');
  buttons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === category);
  });
  renderMenu(category);
}

// Format number to currency
function formatMoney(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Add item to cart
function addToCart(dishId) {
  const dish = menu.find(d => d.id === dishId);
  if (!dish) return;
  
  const existing = cart.find(item => item.dishId === dishId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      dishId: dishId,
      quantity: 1,
      name: dish.name,
      price: dish.discount > 0 ? dish.price * (1 - dish.discount/100) : dish.price,
      image: dish.image
    });
  }
  
  updateCartUI();
  showAlert(`"${dish.name}" savatchaga qo'shildi!`);
}

// Remove or decrease cart item
function updateCartQty(dishId, change) {
  const item = cart.find(i => i.dishId === dishId);
  if (!item) return;
  
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.dishId !== dishId);
  }
  updateCartUI();
}

// Open/Close Side Cart Drawer
function toggleCart(show) {
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.toggle('active', show);
}

// Update Cart Badge and Drawer List
function updateCartUI() {
  const badge = document.getElementById('cartCountBadge');
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.innerText = totalCount;
  
  const cartList = document.getElementById('cartItemsList');
  cartList.innerHTML = '';
  
  let totalPrice = 0;
  
  if (cart.length === 0) {
    cartList.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:var(--text-secondary); display:flex; flex-direction:column; align-items:center; gap:1rem;">
        <i data-lucide="shopping-bag" style="width:40px; height:40px; color:var(--text-muted);"></i>
        <p>Savatchangiz bo'sh. Taom buyurtma qilish uchun menyudan qo'shing.</p>
      </div>
    `;
  } else {
    cart.forEach(item => {
      totalPrice += item.price * item.quantity;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-name">${item.name}</h4>
          <span class="cart-item-price">${formatMoney(item.price)}</span>
        </div>
        <div class="cart-item-quantity">
          <button class="qty-btn" onclick="updateCartQty('${item.dishId}', -1)"><i data-lucide="minus" style="width:12px; height:12px;"></i></button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.dishId}', 1)"><i data-lucide="plus" style="width:12px; height:12px;"></i></button>
        </div>
      `;
      cartList.appendChild(row);
    });
  }
  
  document.getElementById('cartTotalPrice').innerText = formatMoney(totalPrice);
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Trigger buyurtma from Cart button
function startOrderFromCart() {
  if (cart.length === 0) {
    showAlert("Savatchangiz bo'sh!", "error");
    return;
  }
  
  toggleCart(false);
  
  // Set chatbot state to process order confirmation
  chatbotState.state = ChatState.ASK_ADDRESS;
  chatbotState.tempOrder.items = cart.map(i => ({ dishId: i.dishId, quantity: i.quantity }));
  
  // Insert AI message into chat requesting address
  addMessage("ai", `Savatchangiz bo'yicha buyurtmani rasmiylashtirishni boshlaymiz! 🛒
    
  Iltimos, yetkazib berish **manzilingizni** yuboring.`);
}


/* ========================================================
 * CHATBOT AI ASSISTANT LOGIC
 * ======================================================== */

// Submit message from chat input
function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  
  // Add user message to UI
  addMessage("user", text);
  input.value = '';
  
  // Process with artificial delay to feel like "typing"
  setTimeout(() => {
    const aiResponse = getChatBotResponse(text);
    addMessage("ai", aiResponse);
  }, 600);
}

// Append message block to chat messages container
function addMessage(sender, text) {
  const container = document.getElementById('chatMessages');
  const msgWrap = document.createElement('div');
  msgWrap.className = `message ${sender}`;
  
  const avatarHTML = sender === 'ai' 
    ? `<div class="chat-avatar" style="width: 32px; height: 32px; font-size: 0.9rem;"><i data-lucide="bot"></i></div>`
    : '';
    
  msgWrap.innerHTML = `
    ${avatarHTML}
    <div class="msg-bubble">${text}</div>
  `;
  container.appendChild(msgWrap);
  container.scrollTop = container.scrollHeight;
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Main AI matching and state machine logic
function getChatBotResponse(input) {
  const normalized = input.toLowerCase().trim();
  
  // ==================== STATE MACHINE OVERRIDES ====================
  
  // STATE: ASK_QTY (Waiting for quantity of a pending dish)
  if (chatbotState.state === ChatState.ASK_QTY && chatbotState.pendingDish) {
    const qty = parseInt(normalized.replace(/[^0-9]/g, ''));
    if (isNaN(qty) || qty <= 0) {
      return "Iltimos, sonini to'g'ri ko'rsating. Nechta buyurtma qilasiz? (Masalan: 1, 2, 3)";
    }
    
    // Add to cart
    const dish = chatbotState.pendingDish;
    const existing = cart.find(i => i.dishId === dish.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({
        dishId: dish.id,
        quantity: qty,
        name: dish.name,
        price: dish.discount > 0 ? dish.price * (1 - dish.discount/100) : dish.price,
        image: dish.image
      });
    }
    updateCartUI();
    
    chatbotState.state = ChatState.IDLE;
    chatbotState.pendingDish = null;
    
    return `Savatchangizga ${qty} ta "${dish.name}" qo'shildi! 🛒
    
    Yana biror narsa buyurtma qilasizmi? Yoki rasmiylashtirishni boshlaymizmi? (Davom etish uchun 'yetkazib berish' yoki manzilingizni yozib yuboring)`;
  }
  
  // STATE: ASK_ADDRESS
  if (chatbotState.state === ChatState.ASK_ADDRESS) {
    chatbotState.tempOrder.address = input;
    chatbotState.state = ChatState.ASK_PHONE;
    return "Manzilingiz qabul qilindi. ✅\n\nEndi, iltimos, aloqa uchun **telefon raqamingizni** yuboring.";
  }
  
  // STATE: ASK_PHONE
  if (chatbotState.state === ChatState.ASK_PHONE) {
    chatbotState.tempOrder.phone = input;
    chatbotState.state = ChatState.ASK_PAYMENT;
    return `Rahmat! 📱 Telefon raqamingiz saqlandi.
    
    Iltimos, to'lov usulini tanlang:
    1. **Naqd pul** (Kuryerga yetkazilganda)
    2. **Plastik karta** (Click/Payme orqali oldindan)`;
  }
  
  // STATE: ASK_PAYMENT
  if (chatbotState.state === ChatState.ASK_PAYMENT) {
    let payment = '';
    if (normalized.includes('1') || normalized.includes('naqd') || normalized.includes('cash')) {
      payment = 'Naqd pul';
    } else if (normalized.includes('2') || normalized.includes('karta') || normalized.includes('click') || normalized.includes('payme') || normalized.includes('plastik')) {
      payment = 'Plastik karta';
    } else {
      return "Iltimos, to'g'ri to'lov usulini tanlang. 'Naqd pul' yoki 'Plastik karta' deb yozishingiz mumkin.";
    }
    
    chatbotState.tempOrder.paymentMethod = payment;
    chatbotState.state = ChatState.CONFIRMATION;
    
    // Generate order summary
    let summary = "Buyurtma tafsilotlari: 📋\n";
    let total = 0;
    
    // Check if items list is filled from temporary order or directly from cart
    const itemsToConfirm = chatbotState.tempOrder.items.length > 0 
      ? chatbotState.tempOrder.items 
      : cart.map(i => ({ dishId: i.dishId, quantity: i.quantity }));
      
    itemsToConfirm.forEach(item => {
      const dish = menu.find(d => d.id === item.dishId);
      if (dish) {
        const price = dish.discount > 0 ? dish.price * (1 - dish.discount/100) : dish.price;
        summary += `• ${item.quantity} × ${dish.name} (${formatMoney(price)})\n`;
        total += price * item.quantity;
      }
    });
    
    summary += `\nJami summa: **${formatMoney(total)}**`;
    summary += `\nManzil: ${chatbotState.tempOrder.address}`;
    summary += `\nTelefon: ${chatbotState.tempOrder.phone}`;
    summary += `\nTo'lov turi: ${payment}`;
    summary += `\n\nTasdiqlaysizmi? (Tasdiqlash uchun **'tasdiqlayman'** deb yozing)`;
    
    return summary;
  }
  
  // STATE: CONFIRMATION
  if (chatbotState.state === ChatState.CONFIRMATION) {
    if (normalized.includes('tasdiq') || normalized.includes('xa') || normalized.includes('yes') || normalized.includes('ok')) {
      // Create actual order
      const newOrder = {
        id: "ORD_" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleString(),
        customer: chatbotState.tempOrder.phone.split(' ')[0], // fallback or parsing
        details: {
          address: chatbotState.tempOrder.address,
          phone: chatbotState.tempOrder.phone,
          paymentMethod: chatbotState.tempOrder.paymentMethod
        },
        items: cart.length > 0 
          ? cart.map(i => ({ dishId: i.dishId, name: i.name, quantity: i.quantity, price: i.price }))
          : chatbotState.tempOrder.items.map(item => {
              const d = menu.find(dish => dish.id === item.dishId);
              return {
                dishId: item.dishId,
                name: d ? d.name : "Noma'lum",
                quantity: item.quantity,
                price: d ? (d.discount > 0 ? d.price * (1 - d.discount/100) : d.price) : 0
              };
            }),
        status: 'new'
      };
      
      // Calculate total
      newOrder.total = newOrder.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
      
      // Add to database
      orders.push(newOrder);
      saveOrdersToStorage();
      
      // Reset chatbot ordering state & cart
      chatbotState.state = ChatState.IDLE;
      chatbotState.tempOrder = { items: [], address: '', phone: '', paymentMethod: '' };
      cart = [];
      updateCartUI();
      updateAdminUI(); // Update admin notifications immediately
      
      return "Buyurtmangiz qabul qilindi ✅\n\nTez orada operator siz bilan bog'lanadi. E'tiboringiz uchun rahmat! 😊";
    } else {
      chatbotState.state = ChatState.IDLE;
      return "Buyurtma bekor qilindi. Boshqa yordam kerakmi? 😊";
    }
  }

  // ==================== KEYWORD DICTIONARY MATCHING ====================
  
  // Greetings
  if (normalized.includes('salom') || normalized.includes('assalom') || normalized.includes('hello')) {
    return "Assalomu alaykum! 😊 Restoranimizga xush kelibsiz. Sizga qanday yordam bera olaman?";
  }
  
  // Cart Display
  if (normalized.includes('savatcha') || normalized.includes('savat') || normalized.includes('korzinka')) {
    if (cart.length === 0) {
      return "Savatchangiz bo'sh. Menyudan taomlarni qo'shib buyurtma berishingiz mumkin.";
    }
    let cartResponse = "Savatchangiz:\n";
    let jami = 0;
    cart.forEach(item => {
      cartResponse += `• ${item.quantity} × ${item.name} (${formatMoney(item.price)})\n`;
      jami += item.price * item.quantity;
    });
    cartResponse += `\nJami: **${formatMoney(jami)}**`;
    return cartResponse;
  }
  
  // Checkout command
  if (normalized.includes('buyurtma') || normalized.includes('zakaz')) {
    // If cart is empty, ask them what they want
    if (cart.length === 0) {
      chatbotState.state = ChatState.ASK_DISH;
      return "Marhamat 😊\nQaysi taomni buyurtma qilmoqchisiz?";
    } else {
      // Cart has items, directly ask for address
      chatbotState.state = ChatState.ASK_ADDRESS;
      chatbotState.tempOrder.items = cart.map(i => ({ dishId: i.dishId, quantity: i.quantity }));
      return "Savatchangizdagi taomlarni buyurtma qilishga o'tamiz! 🛒\n\nIltimos, yetkazib berish **manzilingizni** yuboring.";
    }
  }
  
  // Delivery Query
  if (normalized.includes('dostavka') || normalized.includes('yetkazib') || normalized.includes('yetqazib')) {
    chatbotState.state = ChatState.ASK_ADDRESS;
    chatbotState.tempOrder.items = cart.map(i => ({ dishId: i.dishId, quantity: i.quantity }));
    return "Ha. Yetkazib berish xizmati mavjud. 🚚\nIltimos, manzilingizni yuboring.";
  }
  
  // Work Hours
  if (normalized.includes('ish vaqt') || normalized.includes('soat nechchigacha') || normalized.includes('soat nechida') || normalized.includes('vaqti') || normalized.includes('grafik')) {
    return "Restoranimiz har kuni soat **10:00 dan 23:00 gacha** xizmat ko'rsatadi. Kutib qolamiz! 🕒";
  }
  
  // Branches / Location
  if (normalized.includes('filial') || normalized.includes('manzil') || normalized.includes('qayerda') || normalized.includes('lokatsiya')) {
    return "Bizning filiallarimiz:\n📍 Toshkent shahri, Chilonzor 9-daha (bosh filial)\n📍 Toshkent shahri, Amir Temur ko'chasi 12-uy\n\nKeling va mazali taomlarimizdan bahramand bo'ling! 😊";
  }
  
  // Promos / Discounts
  if (normalized.includes('aksiya') || normalized.includes('chegirma') || normalized.includes('skidka') || normalized.includes('taklif')) {
    const discountedDishes = menu.filter(d => d.available && d.discount > 0);
    let promoText = "Bugungi aksiyalar: 🎁\n• 2 ta pizza olsangiz 1 litr kola bepul.\n";
    if (discountedDishes.length > 0) {
      discountedDishes.forEach(d => {
        promoText += `• **${d.name}** taomiga ${d.discount}% chegirma! (Hozirgi narxi: ${formatMoney(d.price * (1 - d.discount/100))})\n`;
      });
    }
    return promoText;
  }
  
  // Spicy Food Recommendation
  if (normalized.includes('achchiq') || normalized.includes('spicy') || normalized.includes('ostriy')) {
    const spicyDishes = menu.filter(d => d.available && d.spicy_level > 0);
    if (spicyDishes.length === 0) {
      return "Kechirasiz, hozirgi menyuda achchiq taomlar mavjud emas.";
    }
    let reply = "Sizga quyidagi achchiq taomlarni tavsiya qilaman: 🌶️\n";
    spicyDishes.forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)} (${d.ingredients})\n`;
    });
    return reply;
  }
  
  // Vegetarian Food Recommendation
  if (normalized.includes('goshtsiz') || normalized.includes('go\'shtsiz') || normalized.includes('vegetarian') || normalized.includes('vegan') || normalized.includes('sabzavot')) {
    const vegDishes = menu.filter(d => d.available && !d.ingredients.toLowerCase().includes('go\'sht') && !d.ingredients.toLowerCase().includes('mol go\'shti') && !d.ingredients.toLowerCase().includes('tovuq') && !d.ingredients.toLowerCase().includes('meat') && !d.ingredients.toLowerCase().includes('beef') && !d.ingredients.toLowerCase().includes('sosiska'));
    if (vegDishes.length === 0) {
      return "Kechirasiz, hozirda go'shtsiz taomlar menyuda mavjud emas.";
    }
    let reply = "Ha, albatta! Go'shtsiz vegetarian taomlarimiz: 🥗\n";
    vegDishes.forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)} (${d.ingredients})\n`;
    });
    return reply;
  }
  
  // Kids Menu Recommendation
  if (normalized.includes('bola') || normalized.includes('kichkina') || normalized.includes('kids') || normalized.includes('bolalar')) {
    // Recommending non-spicy, healthy, or fast foods children like
    const kidsDishes = menu.filter(d => d.available && d.spicy_level === 0 && (d.category === 'desert' || d.name.toLowerCase().includes('chips') || d.name.toLowerCase().includes('nuggets') || d.name.toLowerCase().includes('fries') || d.name.toLowerCase().includes('margherita')));
    let reply = "Bolalar uchun tavsiya qilamiz: 👶\n";
    if (kidsDishes.length > 0) {
      kidsDishes.forEach(d => {
        reply += `• **${d.name}** - ${formatMoney(d.price)}\n`;
      });
    } else {
      reply += "• French Fries (Kartoshka fri)\n• Mini Pizza\n• Chocolate Souffle\n• Tabiiy sharbatlar";
    }
    return reply;
  }
  
  // Price query (e.g. "Pizza narxi necha", "Cheeseburger qancha")
  for (let dish of menu) {
    if (normalized.includes(dish.name.toLowerCase()) && (normalized.includes('narx') || normalized.includes('qancha') || normalized.includes('nechi') || normalized.includes('necha') || normalized.includes('necha pul'))) {
      const price = dish.discount > 0 ? dish.price * (1 - dish.discount/100) : dish.price;
      return `"${dish.name}" narxi: **${formatMoney(price)}** ${dish.discount > 0 ? `(${dish.discount}% chegirma bilan)` : ''}`;
    }
  }

  // Ingredients/Tarkibi query (e.g. "Tarkibida nima bor", "Nimalardan tayyorlanadi")
  for (let dish of menu) {
    if (normalized.includes(dish.name.toLowerCase()) && (normalized.includes('tarkib') || normalized.includes('ingredient') || normalized.includes('nima bor') || normalized.includes('nimalardan tayyorlanadi'))) {
      return `"${dish.name}" tarkibi:\n${dish.ingredients.split(', ').map(i => `• ${i}`).join('\n')}`;
    }
  }
  
  // Allergen query
  for (let dish of menu) {
    if (normalized.includes(dish.name.toLowerCase()) && (normalized.includes('allergen') || normalized.includes('allergiya') || normalized.includes('zarar'))) {
      return `"${dish.name}" allergenlari: **${dish.allergens || "Mavjud emas (xavfsiz)"}**`;
    }
  }
  
  // Cheap Food Query (under 30000 UZS)
  if (normalized.includes('arzon') || normalized.includes('cheap') || normalized.includes('deshyoviy')) {
    const cheapDishes = [...menu].filter(d => d.available).sort((a,b) => a.price - b.price);
    let reply = "Eng arzon va hamyonbop taomlarimiz: 🪙\n";
    cheapDishes.slice(0, 3).forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)}\n`;
    });
    return reply;
  }
  
  // Expensive/Premium Food Query
  if (normalized.includes('qimmat') || normalized.includes('premium') || normalized.includes('eng shirin') || normalized.includes('zo\'r') || normalized.includes('dabdaba')) {
    const expensiveDishes = [...menu].filter(d => d.available).sort((a,b) => b.price - a.price);
    let reply = "Bizning premium taomlarimiz: 🌟\n";
    expensiveDishes.slice(0, 3).forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)} (${d.ingredients})\n`;
    });
    return reply;
  }

  // Drinks query
  if (normalized.includes('ichimlik') || normalized.includes('napitok') || normalized.includes('suv') || normalized.includes('cola') || normalized.includes('fanta') || normalized.includes('choy') || normalized.includes('kofe')) {
    const drinks = menu.filter(d => d.available && d.category === 'ichimlik');
    let reply = "Bizning salqin va issiq ichimliklarimiz: 🥤\n";
    drinks.forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)}\n`;
    });
    return reply;
  }

  // Dessert / Shirinlik query
  if (normalized.includes('shirinlik') || normalized.includes('desert') || normalized.includes('tort') || normalized.includes('piroji') || normalized.includes('souffle') || normalized.includes('muzqaymoq')) {
    const desserts = menu.filter(d => d.available && d.category === 'desert');
    let reply = "Mazali desertlarimiz: 🍰\n";
    desserts.forEach(d => {
      reply += `• **${d.name}** - ${formatMoney(d.price)}\n`;
    });
    return reply;
  }
  
  // Direct Add Dish from Chat (e.g., "Cheeseburger 2 ta", "2 ta cheeseburger")
  // Search for quantity first
  const parsedQty = parseInt(normalized.replace(/[^0-9]/g, ''));
  const finalQty = isNaN(parsedQty) ? 1 : parsedQty;
  
  // Match dish names
  for (let dish of menu) {
    if (normalized.includes(dish.name.toLowerCase()) && dish.available) {
      if (isNaN(parsedQty)) {
        // If they just said "Cheeseburger", ask for quantity
        chatbotState.state = ChatState.ASK_QTY;
        chatbotState.pendingDish = dish;
        return `"${dish.name}" taomidan nechta buyurtma qilishni xohlaysiz?`;
      } else {
        // Quantified item added
        const existing = cart.find(i => i.dishId === dish.id);
        if (existing) {
          existing.quantity += finalQty;
        } else {
          cart.push({
            dishId: dish.id,
            quantity: finalQty,
            name: dish.name,
            price: dish.discount > 0 ? dish.price * (1 - dish.discount/100) : dish.price,
            image: dish.image
          });
        }
        updateCartUI();
        return `Savatchangizga ${finalQty} ta "${dish.name}" qo'shildi! 🛒\n\nYana biror narsa buyurtma qilasizmi? Yoki etkazib berish manzilingizni yuborasizmi? (Davom etish uchun 'yetkazib berish' deb yozing)`;
      }
    }
  }

  // STATE: ASK_DISH input matching
  if (chatbotState.state === ChatState.ASK_DISH) {
    for (let dish of menu) {
      if (normalized.includes(dish.name.toLowerCase()) && dish.available) {
        chatbotState.state = ChatState.ASK_QTY;
        chatbotState.pendingDish = dish;
        return `Nechta "${dish.name}" buyurtma qilmoqchisiz?`;
      }
    }
  }

  // Restrictions check
  if (normalized.includes('siyosat') || normalized.includes('prezident') || normalized.includes('saylov') || normalized.includes('urush') || normalized.includes('tibbiy') || normalized.includes('dori') || normalized.includes('kasal') || normalized.includes('din ') || normalized.includes('hudoj') || normalized.includes('islom') || normalized.includes('xristian')) {
    return "Kechirasiz, men faqat restoran menyusi va buyurtmalari bo'yicha yordam bera olaman. Siyosiy, diniy yoki tibbiy mavzularda javob bera olmayman.";
  }

  // Fallback response
  return "Kechirasiz, bu ma'lumot hozir mavjud emas. Operator bilan bog'lanishingiz mumkin. Yordam olish uchun 'yetkazib berish', 'aksiya' yoki taom nomini yozishingiz mumkin.";
}


/* ========================================================
 * ADMIN PANEL LOGIC
 * ======================================================== */

function updateAdminUI() {
  renderDashboardStats();
  renderRecentOrders();
  renderOrdersManager();
  renderAdminMenuTable();
}

// 1. Dashboard Stats calculations
function renderDashboardStats() {
  // Total sales
  const sales = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.total, 0);
  document.getElementById('statTotalSales').innerText = formatMoney(sales);
  
  // Total Orders count
  document.getElementById('statTotalOrders').innerText = orders.length;
  
  // Active Orders count (status is not delivered)
  const active = orders.filter(o => o.status !== 'delivered').length;
  document.getElementById('statActiveOrders').innerText = active;
  
  // New orders badge in sidebar
  const newOrdersCount = orders.filter(o => o.status === 'new').length;
  const badge = document.getElementById('newOrdersCountBadge');
  if (newOrdersCount > 0) {
    badge.innerText = newOrdersCount;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

// 2. Render recent orders in Dashboard
function renderRecentOrders() {
  const tbody = document.getElementById('recentOrdersTableBody');
  tbody.innerHTML = '';
  
  // Show last 5 orders
  const recent = [...orders].reverse().slice(0, 5);
  
  if (recent.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">Buyurtmalar mavjud emas.</td></tr>`;
    return;
  }
  
  recent.forEach(order => {
    const tr = document.createElement('tr');
    
    // Status text translation
    let statusText = 'Yangi';
    let statusClass = 'new';
    if (order.status === 'cooking') { statusText = 'Tayyorlanmoqda'; statusClass = 'cooking'; }
    if (order.status === 'shipping') { statusText = 'Yo\'lda'; statusClass = 'shipping'; }
    if (order.status === 'delivered') { statusText = 'Yetkazildi'; statusClass = 'delivered'; }
    
    const itemsText = order.items.map(i => `${i.quantity} × ${i.name}`).join(', ');
    
    tr.innerHTML = `
      <td><strong>#${order.id}</strong></td>
      <td>${order.details ? order.details.phone : order.customer}</td>
      <td>${order.details ? order.details.phone : "Yo'q"}</td>
      <td style="max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${itemsText}">${itemsText}</td>
      <td><strong>${formatMoney(order.total)}</strong></td>
      <td><span class="status-badge ${statusClass}">${statusText}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// 3. Render all orders in Orders manager tab
function renderOrdersManager() {
  const tbody = document.getElementById('ordersManagerTableBody');
  tbody.innerHTML = '';
  
  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted);">Buyurtmalar mavjud emas.</td></tr>`;
    return;
  }
  
  [...orders].reverse().forEach(order => {
    const tr = document.createElement('tr');
    
    const itemsHTML = order.items.map(i => `• ${i.quantity} × ${i.name} (${formatMoney(i.price)})`).join('<br>');
    const address = order.details ? order.details.address : "Lokal";
    const phone = order.details ? order.details.phone : "Kiritilmagan";
    const payment = order.details ? order.details.paymentMethod : "Naqd pul";
    
    tr.innerHTML = `
      <td><strong>#${order.id}</strong></td>
      <td style="font-size:0.8rem; color:var(--text-secondary);">${order.date}</td>
      <td>
        <div style="font-weight:600;">${phone}</div>
        <div style="font-size:0.8rem; color:var(--text-secondary);">${address}</div>
      </td>
      <td style="font-size:0.82rem; line-height:1.4;">${itemsHTML}</td>
      <td><span style="font-size:0.8rem; background:rgba(255,255,255,0.02); padding:2px 8px; border-radius:5px;">${payment}</span></td>
      <td><strong>${formatMoney(order.total)}</strong></td>
      <td>
        <select class="form-input" style="padding:0.4rem; font-size:0.8rem;" onchange="changeOrderStatus('${order.id}', this.value)">
          <option value="new" ${order.status === 'new' ? 'selected' : ''}>Yangi</option>
          <option value="cooking" ${order.status === 'cooking' ? 'selected' : ''}>Tayyorlanmoqda</option>
          <option value="shipping" ${order.status === 'shipping' ? 'selected' : ''}>Yo'lda</option>
          <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Yetkazildi</option>
        </select>
      </td>
      <td>
        <div class="action-row">
          <button class="btn-icon btn-danger" onclick="deleteOrder('${order.id}')" title="Buyurtmani o'chirish">
            <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Change status of order
function changeOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveOrdersToStorage();
    renderDashboardStats();
    showAlert(`Buyurtma #${orderId} holati o'zgartirildi!`);
  }
}

// Delete order from admin panel
function deleteOrder(orderId) {
  if (confirm(`Haqiqatan ham #${orderId} buyurtmani o'chirib tashlamoqchimisiz?`)) {
    orders = orders.filter(o => o.id !== orderId);
    saveOrdersToStorage();
    renderDashboardStats();
    renderRecentOrders();
    renderOrdersManager();
    showAlert("Buyurtma o'chirildi.", "error");
  }
}

// 4. Render Menu Manager table
function renderAdminMenuTable() {
  const tbody = document.getElementById('adminMenuTableBody');
  tbody.innerHTML = '';
  
  menu.forEach(item => {
    const tr = document.createElement('tr');
    
    let priceText = formatMoney(item.price);
    if (item.discount > 0) {
      const discounted = item.price * (1 - item.discount/100);
      priceText = `<span style="text-decoration:line-through; font-size:0.75rem; color:var(--text-muted);">${formatMoney(item.price)}</span><br><strong>${formatMoney(discounted)}</strong>`;
    }
    
    tr.innerHTML = `
      <td>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <img src="${item.image}" alt="${item.name}" style="width:34px; height:34px; border-radius:50%; object-fit:cover; background:var(--bg-tertiary);">
          <div>
            <div style="font-weight:600;">${item.name}</div>
            <div style="font-size:0.7rem; color:var(--text-muted); max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.ingredients}</div>
          </div>
        </div>
      </td>
      <td><span style="font-size:0.8rem; text-transform:capitalize;">${item.category}</span></td>
      <td>${priceText}</td>
      <td>
        <span class="status-badge ${item.available ? 'new' : 'delivered'}">
          ${item.available ? 'Mavjud' : 'Sotuvda yo\'q'}
        </span>
      </td>
      <td>
        <div class="action-row">
          <button class="btn-icon" onclick="editDish('${item.id}')" title="Tahrirlash">
            <i data-lucide="edit-3" style="width:14px; height:14px;"></i>
          </button>
          <button class="btn-icon btn-danger" onclick="deleteDish('${item.id}')" title="O'chirish">
            <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Delete dish from menu
function deleteDish(dishId) {
  const dish = menu.find(d => d.id === dishId);
  if (!dish) return;
  
  if (confirm(`Haqiqatan ham "${dish.name}" taomini menyudan o'chirmoqchimisiz?`)) {
    menu = menu.filter(d => d.id !== dishId);
    saveMenuToStorage();
    renderMenu(); // Update client menu view
    renderAdminMenuTable();
    showAlert(`"${dish.name}" o'chirildi!`, "error");
  }
}

// Edit dish form fill
function editDish(dishId) {
  const dish = menu.find(d => d.id === dishId);
  if (!dish) return;
  
  document.getElementById('editDishId').value = dish.id;
  document.getElementById('dishName').value = dish.name;
  document.getElementById('dishCategory').value = dish.category;
  document.getElementById('dishPrice').value = dish.price;
  document.getElementById('dishDescription').value = dish.description;
  document.getElementById('dishIngredients').value = dish.ingredients;
  document.getElementById('dishAllergens').value = dish.allergens || '';
  document.getElementById('dishImage').value = dish.image;
  document.getElementById('dishSpicyLevel').value = dish.spicy_level;
  document.getElementById('dishCookingTime').value = dish.cooking_time;
  document.getElementById('dishAvailable').checked = dish.available;
  document.getElementById('dishDiscount').value = dish.discount || 0;
  
  document.getElementById('formTitle').innerText = "Taomni tahrirlash";
  document.getElementById('cancelEditBtn').style.display = 'block';
  
  // Scroll form into view
  document.getElementById('menuForm').scrollIntoView({ behavior: 'smooth' });
}

// Reset menu management form
function resetMenuForm() {
  document.getElementById('editDishId').value = '';
  document.getElementById('menuForm').reset();
  document.getElementById('formTitle').innerText = "Yangi taom qo'shish";
  document.getElementById('cancelEditBtn').style.display = 'none';
}

// Handle submit for menu add/edit form
function handleMenuFormSubmit(e) {
  e.preventDefault();
  
  const id = document.getElementById('editDishId').value;
  const name = document.getElementById('dishName').value.trim();
  const category = document.getElementById('dishCategory').value;
  const price = parseInt(document.getElementById('dishPrice').value);
  const description = document.getElementById('dishDescription').value.trim();
  const ingredients = document.getElementById('dishIngredients').value.trim();
  const allergens = document.getElementById('dishAllergens').value.trim();
  const image = document.getElementById('dishImage').value.trim();
  const spicy_level = parseInt(document.getElementById('dishSpicyLevel').value);
  const cooking_time = parseInt(document.getElementById('dishCookingTime').value);
  const available = document.getElementById('dishAvailable').checked;
  const discount = parseInt(document.getElementById('dishDiscount').value) || 0;
  
  if (id) {
    // Edit existing dish
    const index = menu.findIndex(d => d.id === id);
    if (index !== -1) {
      menu[index] = {
        id, name, category, price, description, ingredients, allergens, image, spicy_level, cooking_time, available, discount
      };
      showAlert(`"${name}" tahrirlandi!`);
    }
  } else {
    // Create new dish
    const newDish = {
      id: "dish_" + (menu.length + 1) + "_" + Math.floor(Math.random() * 100),
      name, category, price, description, ingredients, allergens, image, spicy_level, cooking_time, available, discount
    };
    menu.push(newDish);
    showAlert(`"${name}" qo'shildi!`);
  }
  
  saveMenuToStorage();
  resetMenuForm();
  renderMenu(); // Update client menu view
  renderAdminMenuTable();
}
