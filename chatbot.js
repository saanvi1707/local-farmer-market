// LOCAL FARMER MARKET CHATBOT

// Create chatbot button
const chatButton = document.createElement("button");
chatButton.id = "chat-toggle";
chatButton.innerHTML = "💬";
chatButton.title = "Chat with Farmer Market Assistant";
document.body.appendChild(chatButton);

// Create chatbot window
const chatBox = document.createElement("div");
chatBox.id = "chat-box";

chatBox.innerHTML = `
  <div class="chat-header">
    <div>
      <strong>🌱 Farmer Market Assistant</strong>
      <small>Online | Ready to help</small>
    </div>
    <button id="chat-close">✕</button>
  </div>

  <div id="chat-messages">
    <div class="bot-message">
      Hello! 👋 Welcome to Local Farmer Market!
      <br><br>
      I can help you with product details,
      prices and ordering.
      <br><br>
      What would you like to know?
    </div>
  </div>

  <div class="chat-input-area">
    <input
      type="text"
      id="chat-input"
      placeholder="Type your message..."
    >
    <button id="chat-send">➤</button>
  </div>
`;

document.body.appendChild(chatBox);

// Open chatbot
chatButton.addEventListener("click", function() {
  chatBox.style.display = "flex";
  chatButton.style.display = "none";
});

// Close chatbot
document.getElementById("chat-close")
.addEventListener("click", function() {
  chatBox.style.display = "none";
  chatButton.style.display = "block";
});

// Add messages
function addMessage(message, className) {
  const messages = document.getElementById("chat-messages");

  const div = document.createElement("div");
  div.className = className;
  div.textContent = message;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

// Chatbot answers
function getBotResponse(message) {

  const msg = message.toLowerCase();

  // Greetings
  if (msg.includes("hi") ||
      msg.includes("hello") ||
      msg.includes("hey")) {
    return "Hello! 😊 Welcome to Local Farmer Market. How can I help you?";
  }

  // Products
  if (msg.includes("product") ||
      msg.includes("available") ||
      msg.includes("items")) {
    return "We have fresh vegetables, fruits, grains, pulses, spices, dairy products and other farm products!";
  }

  // Tomato price
  if (msg.includes("tomato")) {
    return "🍅 Tomato price is ₹30 per kg.";
  }

  // Potato price
  if (msg.includes("potato")) {
    return "🥔 Potato price is ₹25 per kg.";
  }

  // Onion price
  if (msg.includes("onion")) {
    return "🧅 Onion price is ₹35 per kg.";
  }

  // Apple price
  if (msg.includes("apple")) {
    return "🍎 Apple price is ₹120 per kg.";
  }

  // Banana price
  if (msg.includes("banana")) {
    return "🍌 Banana price is ₹50 per dozen.";
  }

  // Rice price
  if (msg.includes("rice")) {
    return "🌾 Rice price is ₹55 per kg.";
  }

  // Wheat price
  if (msg.includes("wheat")) {
    return "Wheat price is ₹35 per kg.";
  }

  // Ragi price
  if (msg.includes("ragi")) {
    return "Ragi price is ₹45 per kg.";
  }

  // Milk price
  if (msg.includes("milk")) {
    return "🥛 Milk price is ₹40 per litre.";
  }

  // Cart
  if (msg.includes("cart")) {
    return "🛒 Visit the Cart section to view your selected products and total amount.";
  }

  // Ordering
  if (msg.includes("order") ||
      msg.includes("buy") ||
      msg.includes("purchase")) {
    return "To order, select your favourite product, click Add to Cart, enter your delivery details and click Place Order.";
  }

  // Payment
  if (msg.includes("payment") ||
      msg.includes("pay")) {
    return "Please check the payment options provided by the market before completing your purchase. This demo website does not process online payments.";
  }

  // Farmers
  if (msg.includes("farmer")) {
    return "Our platform connects local farmers directly with customers and supports fresh agricultural products.";
  }

  // Delivery
  if (msg.includes("delivery")) {
    return "Please enter your delivery address in the customer details section when placing your order. Actual delivery arrangements need to be confirmed with the seller.";
  }

  // Contact
  if (msg.includes("contact")) {
    return "Please visit the Contact Us section of our website for contact information.";
  }

  // Thanks
  if (msg.includes("thank")) {
    return "You're welcome! 😊 Happy shopping!";
  }

  // Default answer
  return "Sorry! I couldn't understand that question. Try asking about products, prices, cart, ordering or delivery.";
}

// Send message
function sendMessage() {

  const input = document.getElementById("chat-input");
  const message = input.value.trim();

  if (message === "") {
    return;
  }

  addMessage(message, "user-message");

  const response = getBotResponse(message);

  setTimeout(function() {
    addMessage(response, "bot-message");
  }, 400);

  input.value = "";
}

// Send button
document.getElementById("chat-send")
.addEventListener("click", sendMessage);

// Enter key
document.getElementById("chat-input")
.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

// Add chatbot styling
const style = document.createElement("style");

style.textContent = `
#chat-toggle {
  position: fixed;
  bottom: 25px;
  right: 25px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #218838;
  color: white;
  border: none;
  font-size: 28px;
  cursor: pointer;
  z-index: 9999;
  box-shadow: 0 3px 12px #777;
}

#chat-box {
  display: none;
  flex-direction: column;
  position: fixed;
  bottom: 95px;
  right: 25px;
  width: 330px;
  height: 430px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 4px 20px #777;
  z-index: 9999;
  overflow: hidden;
  font-family: Arial, sans-serif;
}

.chat-header {
  background: #218838;
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-header small {
  display: block;
  margin-top: 5px;
}

#chat-close {
  background: none;
  color: white;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

#chat-messages {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  background: #f5f7f4;
}

.bot-message {
  background: #e2f2df;
  color: #222;
  padding: 10px;
  border-radius: 12px;
  margin: 8px 0;
  max-width: 85%;
  font-size: 14px;
  line-height: 1.5;
}

.user-message {
  background: #218838;
  color: white;
  padding: 10px;
  border-radius: 12px;
  margin: 8px 0 8px auto;
  max-width: 85%;
  font-size: 14px;
  line-height: 1.5;
}

.chat-input-area {
  display: flex;
  padding: 10px;
  gap: 6px;
  border-top: 1px solid #ddd;
}

#chat-input {
  flex: 1;
  min-width: 0;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 20px;
  outline: none;
}

#chat-send {
  background: #218838;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  font-size: 18px;
}

@media(max-width: 400px) {
  #chat-box {
    width: calc(100% - 30px);
    right: 15px;
    bottom: 85px;
    height: 420px;
  }
}
`;

document.head.appendChild(style);
