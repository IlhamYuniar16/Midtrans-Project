const express = require('express');
const cors = require('cors');
const midtrans = require('midtrans-client');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const snap = new midtrans.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY
});

app.post('/api/create_transaction', async (req, res) => {
  try {
    const { transaction_details, customer_details } = req.body;

    const param = {
      transaction_details: {
        order_id: transaction_details.order_id,
        gross_amount: Number(transaction_details.gross_amount)
      },
      customer_details: {
        first_name: customer_details.first_name,
        email: customer_details.email
      }
    };

    const transaction = await snap.createTransaction(param);
    res.json(transaction);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
