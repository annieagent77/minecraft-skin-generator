require('dotenv').config();
const express = require('express');
const multer = require('multer');
const fetch = require('node-fetch');
const Stripe = require('stripe');

const app = express();
const upload = multer({ dest: 'uploads/' });
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(express.static('public'));

app.post('/generate', upload.single('photo'), async (req, res) => {
  // Placeholder: replace with real AI image generation call
  const placeholder = 'https://via.placeholder.com/64';
  res.json({ skinUrl: placeholder });
});

app.post('/checkout', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: { name: 'Minecraft Skin' },
        unit_amount: 199,
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url: process.env.BASE_URL + '/success.html',
    cancel_url: process.env.BASE_URL + '/cancel.html',
  });
  res.json({ url: session.url });
});

app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  // Verify Stripe signature in production; unlock skin credit here
  res.json({ received: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server listening on ' + PORT));
