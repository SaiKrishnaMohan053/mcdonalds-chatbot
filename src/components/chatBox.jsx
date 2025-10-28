'use client';
import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  TextField,
  IconButton,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import axios from 'axios';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

export default function ChatBox() {
  const paypalOptions = {
    "client-id": "ASE2GoCTW7gbBG_sUPHvlxGQt17If4-MIz_pKyppehZar55cekz5msCApjYvGFwlcrNeCPOiUBK5uthk",
    currency: "USD",
  };

  const [flatMenu, setFlatMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [messages, setMessages] = useState([
    { sender: 'bot', type: 'deliveryOptions', text: 'Hi there! Will this order be Pickup or Delivery?' },
  ]);

  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    axios
      .get('/api/menu')
      .then((res) => {
        const raw = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.menu)
          ? res.data.menu
          : [];

        const flat = raw.flatMap((item) =>
          item.variants.map((variant, idx) => ({
            id: `${item.id}-${idx}`,
            name: item.name,
            category: variant.category,
            subCategory: variant.subCategory || '',
            price: variant.price,
            calories: variant.calories,
            available: variant.available ?? true,
            mealPrice: variant.mealPrice,
            mealCaloriesRange: variant.mealCaloriesRange,
          }))
        );

        setFlatMenu(flat);
      })
      .catch(() =>
        postBot({ text: "Could not load menu—please check your mock API." })
      );
  }, []);

  const postBot = (msg) =>
    setMessages((prev) => [...prev, { sender: 'bot', ...msg }]);

  const postUser = (text) =>
    setMessages((prev) => [...prev, { sender: 'user', text }]);

  const categories = Array.from(new Set(flatMenu.map((i) => i.category)));

  const handleSend = () => {
    const txt = input.trim();
    if (!txt) return;
    postUser(txt);

    if (txt.toLowerCase() === 'menu') {
      postBot({ type: 'categories', text: 'Please choose a category:'});
    } else if (/^cart$/i.test(txt)) {
      if(cart.length === 0) {
        postBot({ text: 'Your cart is empty—type “menu” to add something.' });
      } else {
        const lines = cart.map((item, i) => 
          `${i + 1}. ${item.name} - $${item.price.toFixed(2)}`
        )
        const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
        postBot({
          type: 'cartDetails',
          lines,
          total
        });
      }
    } else if (/^checkout$/i.test(txt)) {
      if (cart.length === 0) {
        postBot({ text: 'Your cart is empty—type “menu” to add something.' });
      } else {
        const lines = cart.map((item,i) =>
          `${i+1}. ${item.name} — $${item.price.toFixed(2)}`
        );
        const total = cart.reduce((sum,i) => sum + i.price, 0).toFixed(2);
        postBot({
          type: 'checkoutDetails',
          lines,
          total
        })
      }
    } else {
      postBot({ text: "sorry, I didn't catch that. Type “menu” to see our categories." });
    }
    setInput('');
  };

  const handleCategoryClick = (category) => {
    postUser(category);
    const items = flatMenu.filter((i) => i.category === category);
    postBot({ type: 'items', text: `*${category}*—tap an item to add:`, items });
  };

  const handleAddToCart = (item) => {
    setCart((c) => [...c, item]);
    postUser(`Add ${item.name}`);
    postBot({ text: `✔️ Added *${item.name}* to your cart.` });
    postBot({ type: 'postAddOptions' });
  };

  const handleCheckout = () => {
    postUser('checkout');
    if (cart.length === 0) {
      postBot({ text: 'Your cart is empty—type “menu” to add something.' });
      return;
    }
    const lines = cart.map((item, i) =>
      `${i+1}. ${item.name} — $${item.price.toFixed(2)}`
    );
    const total = cart
      .reduce((sum, item) => sum + item.price, 0)
      .toFixed(2);
    postBot({ type: 'checkoutDetails', lines, total });
  };

  const handlePlaceOrder = () => {
    postUser('Place Order');
    postBot({
      type: 'payment',
      text: 'Almost done! Please enter your payment details below:',
      total: cart.reduce((sum, item) => sum + item.price, 0).toFixed(2),
    });
  };

  const handleSelectDelivery = (method) => {
    postUser(method);

    postBot({ text: `Great—that’ll be ${method.toLowerCase()}. Here’s our menu:` });
    postBot({ type: 'categories', text: 'Please choose a category:' });
  };

  const handleCancelOrder = () => {
    postUser('Cancel Order');
    postBot({ text: 'Your order has been cancelled. Type “menu” to start over.' });
    setCart([]);
  }

  return (
    <PayPalScriptProvider options={paypalOptions}>
      <Paper elevation={3} sx={{ p: 2, maxWidth: 600, mx: 'auto', mt: 4 }}>
        <List sx={{ height: 400, overflowY: 'auto' }}>
          {messages.map((m, idx) => (
            <ListItem
              key={idx}
              sx={{
                flexDirection: 'column',
                alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {m.text && !['payment', 'orderConfirmation'].includes(m.type) && (
                <Box
                  sx={{
                    bgcolor: m.sender === 'user' ? 'primary.main' : 'grey.300',
                    color: m.sender === 'user' ? '#fff' : '#000',
                    p: 1.5,
                    borderRadius: 2,
                    maxWidth: '80%',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  <ListItemText
                    primary={m.text}
                    primaryTypographyProps={{ component: 'span', variant: 'body2' }}
                  />
                </Box>
              )}

              {m.type === 'categories' && (
                <Stack direction="row" mt={1} flexWrap="wrap" sx={{ gap: "6px 8px" }}>
                  {categories.map((cat) => (
                    <Chip
                      key={cat}
                      label={cat}
                      clickable
                      onClick={() => handleCategoryClick(cat)}
                    />
                  ))}
                </Stack>
              )}

              {m.type === 'items' && (
                <Stack direction="row" mt={1} flexWrap="wrap" sx={{ gap: "6px 8px" }}>
                  {m.items.map((item) => (
                    <Chip
                      key={item.id}
                      label={`${item.name} — $${item.price.toFixed(2)}`}
                      clickable
                      onClick={() => handleAddToCart(item)}
                    />
                  ))}
                </Stack>
              )}

              {m.type === 'cartDetails' && (
                <>
                  <Box
                    sx={{
                      bgcolor: 'grey.300',
                      color: '#000',
                      p: 1.5,
                      borderRadius: 2,
                      maxWidth: '80%',
                      whiteSpace: 'pre-wrap',
                      mt: 1,
                    }}
                  >
                    {'Your cart:\n\n' +
                      m.lines.join('\n') +
                      `\n\nTotal: $${m.total}`}
                  </Box>
                  <Stack direction="row" spacing={1} mt={1}>
                    <Chip
                      label="Checkout"
                      clickable
                      onClick={handleCheckout}
                    />
                  </Stack>
                </>
              )}

              {m.type === 'deliveryOptions' && (
                <Stack direction="row" spacing={1} mt={1}>
                  <Chip
                    label="Pickup"
                    clickable
                    onClick={() => handleSelectDelivery('Pickup')}
                  />
                  <Chip
                    label="Delivery"
                    clickable
                    onClick={() => handleSelectDelivery('Delivery')}
                  />
                </Stack>
              )}

              {m.type === 'checkoutDetails' && (
                <>
                  <Box sx={{ 
                    bgcolor: 'grey.300',
                    color: '#000',
                    p: 1.5,
                    borderRadius: 2,
                    mt: 1,
                    whiteSpace: 'pre-wrap',
                  }}>
                    {'Here’s your order:\n\n' + m.lines.join('\n') + `\n\nTotal: $${m.total}`}
                  </Box>
                  <Stack direction="row" spacing={1} mt={1}>
                    <Chip
                      label="Place Order"
                      color="success"
                      clickable
                      onClick={handlePlaceOrder}
                    />
                    <Chip
                      label="Cancel Order"
                      color="error"
                      clickable
                      onClick={handleCancelOrder}
                    />
                  </Stack>
                </>
              )}

              {m.type === 'payment' && (
                <Box>
                  <ListItemText
                    primary={m.text + `\n\nTotal: $${m.total}`}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />

                  <PayPalButtons
                    style={{ layout: 'vertical' }}
                    createOrder={(data, actions) =>
                      actions.order.create({
                        purchase_units: [{ amount: { value: m.total } }],
                      })
                    }
                    onApprove={async (data, actions) => {
                      try {
                        const details = await actions.order.capture();

                        const resp = await axios.post('/api/orders', {
                          cart,               
                          paypalOrderId: data.orderID,
                        });

                        const { orderId } = resp.data;
                        console.log(orderId);
                        

                        const lines = cart.map((item, i) =>
                          `${i + 1}. ${item.name} — $${item.price.toFixed(2)}`
                        );
                        const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

                        postBot({
                          type: 'orderConfirmation',
                          orderId: orderId,
                          lines,
                          total,
                          text: `✅ Payment successful! Thanks, ${details.payer.name.given_name}.\nThank you for shopping with us!`
                        });

                        setCart([]);
                      } catch (err) {
                        console.error('Order placement error:', err);
                        postBot({
                          text:
                            '⚠️ Payment went through but we couldn’t create your order. ' +
                            'Please try again or contact support.',
                        });
                      }
                    }}
                    onError={(err) => {
                      console.error('PayPal error:', err);
                      postBot({ text: '❌ Payment failed—please try again.' });
                    }}
                  />
                </Box>
              )}

              {m.type === 'orderConfirmation' && (
                <Box
                  sx={{
                    bgcolor: 'grey.200',
                    p: 2,
                    borderRadius: 2,
                    maxWidth: '80%',
                    mt: 1,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  <Box sx={{ fontWeight: 'bold' }}>
                    Order ID: {m.orderId}
                  </Box>
                  <Box mt={1}>
                    {m.lines.map((line, i) => (
                      <Box key={i}>{line}</Box>
                    ))}
                  </Box>
                  <Box mt={1} sx={{ fontWeight: 'bold' }}>
                    Total: ${m.total}
                  </Box>
                  <Box mt={1}>{m.text}</Box>
                </Box>
              )}

              {m.type === 'postAddOptions' && (
                <Stack direction="row" spacing={1} mt={1}>
                  <Chip
                    label="Menu"
                    clickable
                    onClick={() => {
                      postUser('menu');
                      postBot({ type: 'categories', text: 'Please choose a category:' });
                    }}
                  />
                  <Chip
                    label="Cart"
                    clickable
                    onClick={() => {
                      postUser('cart');
                      if (cart.length === 0) {
                        postBot({ text: 'Your cart is empty—type “menu” to add something.' });
                      } else {
                        const lines = cart.map((item,i) =>
                          `${i+1}. ${item.name} — $${item.price.toFixed(2)}`
                        );
                        const total = cart.reduce((sum,i) => sum + i.price, 0).toFixed(2);
                        postBot({ type: 'cartDetails', lines, total });
                      }
                    }}
                  />
                  <Chip
                    label="Checkout"
                    clickable
                    onClick={handleCheckout}
                  />
                </Stack>
              )}
            </ListItem>
          ))}
          <div ref={endRef} />
        </List>

        <Divider sx={{ my: 1 }} />

        <Box sx={{ display: 'flex' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your message…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <IconButton color="primary" onClick={handleSend} sx={{ ml: 1 }}>
            <SendIcon />
          </IconButton>
        </Box>
      </Paper>
    </PayPalScriptProvider>
  );
}