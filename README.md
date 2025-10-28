# 🍔 McDonald's Chatbot Ordering System (Next.js + PayPal)

An interactive chatbot ordering system built with **Next.js 14**, **Material UI**, and **PayPal Payments**.  
It simulates a McDonald’s ordering experience — customers can chat, view the menu, add items to cart, checkout, and complete a PayPal sandbox payment.

---

## Features

✅ Interactive chatbot UI (built with MUI)  
✅ Dynamic McDonald’s-style menu (mock data via `/api/menu`)  
✅ Add items to cart, view cart, and checkout flow  
✅ PayPal Sandbox integration for mock payments  
✅ Mock order confirmation via `/api/orders`  
✅ Built entirely on **Next.js App Router** (no external Express server)  
✅ Fully responsive and easily extensible

---

## Tech Stack

| Layer | Technology |
|:--|:--|
| Frontend | React 18 (Next.js App Router) |
| Styling | Material UI (MUI v5) |
| State Mgmt | React Hooks |
| API | Next.js API Routes |
| Payments | @paypal/react-paypal-js |
| Data | Mock dataset (`src/data/menuItems.js`) |

---

## Folder Structure

```
src/
├── app/
│   ├── api/
│   │   ├── menu/
│   │   │   └── route.js        → GET all menu items
│   │   └── orders/
│   │       └── route.js        → POST mock order
│   ├── layout.js
│   └── page.js                 → loads ChatBox component
│
├── components/
│   └── ChatBox.jsx             → main chatbot UI
│
├── data/
│   └── menuItems.js            → McDonald's menu data
│
└── styles/
    └── globals.css
```

---

## Installation & Setup

### Clone the Repo
```bash
git clone https://github.com/<your-username>/mcdonalds-chatbot.git
cd mcdonalds-chatbot
```

### Install Dependencies
```bash
npm install
```

### Create Environment Variables
Create a `.env.local` file in the root:

```
NEXT_PUBLIC_PAYPAL_CLIENT_ID=YOUR_PAYPAL_SANDBOX_CLIENT_ID
```

> Use your **PayPal Sandbox** client ID (from [developer.paypal.com](https://developer.paypal.com/dashboard/applications)).

### Run the Development Server
```bash
npm run dev
```

Visit → **[http://localhost:3000](http://localhost:3000)**

---

## How It Works

1. The bot starts by asking whether the order is for **Pickup** or **Delivery**.  
2. Type or click “Menu” to view available categories.  
3. Choose items — they’re automatically added to your cart.  
4. View your cart → Checkout → “Place Order”.  
5. The PayPal sandbox modal appears for payment.  
6. After payment success, you’ll see:
   ```
   Payment successful! Thanks, John.
   Order ID: ORD-ABC123
   Thank you for shopping with us!
   ```

---

## Key Files

| File | Description |
|------|--------------|
| `src/components/ChatBox.jsx` | Chat UI logic — handles user input, messages, and PayPal flow |
| `src/app/api/menu/route.js` | Returns mock McDonald’s menu data |
| `src/app/api/orders/route.js` | Creates a mock order and returns an order ID |
| `src/data/menuItems.js` | Menu items dataset with multiple variants |

---

## Example API Responses

**GET /api/menu**
```json
[
  {
    "id": 1,
    "name": "Cheeseburger",
    "variants": [
      {
        "category": "Burgers",
        "subCategory": "Cheeseburger",
        "price": 2.49,
        "calories": 300
      }
    ]
  }
]
```

**POST /api/orders**
```json
{
  "success": true,
  "orderId": "ORD-9F3KQZ"
}
```

---

## Payments Setup

1. Log into [PayPal Developer Dashboard](https://developer.paypal.com/).  
2. Go to **Sandbox → Accounts → Business Accounts** and create one.  
3. Create an App under **My Apps & Credentials** → get your **Client ID**.  
4. Replace it in `.env.local` as `NEXT_PUBLIC_PAYPAL_CLIENT_ID`.

---

## Screenshots

**💬 Chat Interface**
```
Bot: Hi there! Will this order be Pickup or Delivery?
[ Pickup ] [ Delivery ]
```

**🧾 Cart Summary**
```
Your cart:
1. Cheeseburger — $2.49
Total: $2.49
[ Checkout ]
```

**✅ Payment Confirmation**
```
Payment successful! Thanks, John.
Order ID: ORD-A8B2FQ
Thank you for shopping with us!
```

---

## Future Enhancements

- Add quantity controls for each cart item  
- Save orders to a database (e.g. MongoDB or Supabase)  
- Integrate OpenAI Assistant for natural conversation  
- Add user authentication  
- Deploy to Vercel with environment variables

---

## 🧑‍💻 Author

**Sai Krishna Mohan Kolla**  
Full-Stack Developer (React + Node + AI Integrations)

---

## 🪄 License
MIT © 2025 Sai Krishna Mohan Kolla

---

## ⭐ Support
If you found this project useful, give it a ⭐ on GitHub and share your feedback!