const express = require('express');
const router = express.Router();

/* GET all products */
router.get('/', async (req, res) => {
  const supabase = req.app.locals.supabase;

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: false }); // Optional: keeps new items at the top

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
});

/* GET product by id */
router.get('/:id', async (req, res) => {
  const supabase = req.app.locals.supabase;

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', req.params.id)
    .single();

  // If Supabase can't find the item, give a proper 404
  if (error) {
    const status = error.code === 'PGRST116' ? 404 : 400;
    return res.status(status).json({ error: error.message });
  }

  res.json(data);
});

/* CREATE product */
router.post('/', async (req, res) => {
  const supabase = req.app.locals.supabase;
  const { name, description, price, admin_user_id } = req.body;

  const { data, error } = await supabase
    .from('products')
    .insert([
      { name, description, price, admin_user_id }
    ])
    .select();

  if (error) return res.status(400).json({ error: error.message });

  // FIXED: Send the single object instead of the array wrapper [object]
  res.status(201).json(data[0]); 
});

/* UPDATE product */
router.put('/:id', async (req, res) => {
  const supabase = req.app.locals.supabase;
  const { name, description, price } = req.body;

  const { data, error } = await supabase
    .from('products')
    .update({ name, description, price })
    .eq('id', req.params.id)
    .select();

  if (error) return res.status(400).json({ error: error.message });
  if (!data || data.length === 0) return res.status(404).json({ error: "Product not found" });

  // FIXED: Send the single updated object back to the client
  res.json(data[0]);
});

/* DELETE product */
router.delete('/:id', async (req, res) => {
  const supabase = req.app.locals.supabase;

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', req.params.id);

  if (error) return res.status(400).json({ error: error.message });


  // it just waits for a successful status code to invalidate queries.
  res.json({ message: 'deleted' });
});

module.exports = router;