const pool = require("../db/pool");

async function getItems(req, res) {
  try {
    const categories = await pool.query("SELECT * FROM categories");

    const items = await pool.query(`
      SELECT items.*, categories.name AS category_name
      FROM items
      JOIN categories ON items.category_id = categories.id
      ORDER BY items.id
    `);

    res.render("index", {
      categories: categories.rows,
      items: items.rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Database error");
  }
}

async function newItemGet(req, res) {
  const categories = await pool.query("SELECT * FROM categories");
  res.render("new-item", { categories: categories.rows });
}

async function newItemPost(req, res) {
  const { name, description, price, quantity, category_id } = req.body;

  try {
    await pool.query(
      `INSERT INTO items (name, description, price, quantity, category_id)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, description, price, quantity, category_id]
    );

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Could not add product");
  }
}

async function editItemGet(req, res) {
  const { id } = req.params;

  try {
    const item = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
    const categories = await pool.query("SELECT * FROM categories");

    if (item.rows.length === 0) {
      return res.status(404).send("Product not found");
    }

    res.render("edit-item", {
      item: item.rows[0],
      categories: categories.rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Database error");
  }
}

async function editItemPost(req, res) {
  const { id } = req.params;
  const { name, description, price, quantity, category_id } = req.body;

  try {
    await pool.query(
      `UPDATE items
       SET name = $1, description = $2, price = $3,
           quantity = $4, category_id = $5
       WHERE id = $6`,
      [name, description, price, quantity, category_id, id]
    );

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Could not update product");
  }
}

async function deleteItemPost(req, res) {
  try {
    await pool.query("DELETE FROM items WHERE id = $1", [req.params.id]);
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Could not delete product");
  }
}

module.exports = {
  getItems,
  newItemGet,
  newItemPost,
  editItemGet,
  editItemPost,
  deleteItemPost,
};