require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const { createClient } = require('@supabase/supabase-js');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.locals.supabase = supabase;

// app.use('/auth', require('./routes/auth'));
app.use('/products', require('./routes/products'));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
module.exports = app;