const express = require('express');
const router = express.Router();

let customers = [];
let nextId = 1;

// Register a customer
router.post('/', (req, res) => {
  const { customerName, email, phone, address, idProofType } = req.body;
  if (!customerName || !email || !phone || !address || !idProofType) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  if (!['Aadhaar', 'Passport', 'Driving Licence'].includes(idProofType)) {
    return res.status(400).json({ message: 'Invalid idProofType' });
  }
  if (customers.some((c) => c.email === email)) {
    return res.status(400).json({ message: 'Email already exists' });
  }
  const newCustomer = { id: String(nextId++), customerName, email, phone, address, idProofType, createdAt: new Date() };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// Retrieve all customers
router.get('/', (req, res) => {
  res.status(200).json(customers);
});

// Retrieve customer by ID
router.get('/:id', (req, res) => {
  const customer = customers.find((c) => c.id === req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.status(200).json(customer);
});

// Update customer details
router.put('/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Customer not found' });
  customers[index] = { ...customers[index], ...req.body };
  res.status(200).json(customers[index]);
});

// Delete customer
router.delete('/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Customer not found' });
  customers.splice(index, 1);
  res.status(200).json({ message: 'Customer deleted successfully' });
});

module.exports = router;
