const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.json());


const filePath = path.join(__dirname, 'data', 'products.json');

let products = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

console.log("Loaded products:", products.length);


app.get('/', (req, res) => {
  res.status(200).send('API is working 🚀');
});


app.get('/api/v1/products', (req, res) => {
  res.status(200).json({
    status: 'success',
    results: products.length,
    data: {
      products
    }
  });
});

app.get('/api/v1/products/:id', (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      status: 'fail',
      message: 'Product not found'
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      product
    }
  });
});

app.post('/api/v1/products', (req, res) => {
  const newId = products.length > 0 ? products.at(-1).id + 1 : 1;

  const newProduct = { id: newId, ...req.body };

  products.push(newProduct);

  fs.writeFile(
    filePath,
    JSON.stringify(products, null, 2),
    (err) => {
      if (err) {
        return res.status(500).json({
          status: 'error',
          message: 'could not save product'
        });
      }

      res.status(201).json({
        status: 'success',
        data: {
          product: newProduct
        }
      });
    }
  );
});

app.listen(5000, () => {
  console.log('server is running on port 5000');
});