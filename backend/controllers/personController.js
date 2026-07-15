const Person = require('../models/Person');
const Product = require('../models/Product');

// POST /api/persons — Create a new person OR return existing if name matches
const createOrGetPerson = async (req, res) => {
  try {
    const { name, brandLabel, contactNumber } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Person name is required' });
    }

    // Case-insensitive name lookup
    let person = await Person.findOne({ name: { $regex: `^${name.trim()}$`, $options: 'i' } });

    if (!person) {
      person = await Person.create({
        name: name.trim(),
        brandLabel: brandLabel?.trim() || '',
        contactNumber: contactNumber?.trim() || '',
      });
    }

    res.status(201).json({ success: true, person });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/persons — All persons sorted by name
const getAllPersons = async (req, res) => {
  try {
    const persons = await Person.find().sort({ name: 1 });

    // For each person, compute totals
    const personsWithTotals = await Promise.all(
      persons.map(async (person) => {
        const products = await Product.find({ person: person._id });
        const totalValue = products.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
        const totalPaid = person.payments.reduce((sum, pay) => sum + pay.amount, 0);
        const pendingAmount = totalValue - totalPaid;

        return {
          ...person.toObject(),
          totalValue,
          totalPaid,
          pendingAmount,
          productCount: products.length,
        };
      })
    );

    res.json({ success: true, data: personsWithTotals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/persons/:id — Full person profile with products, totals
const getPersonProfile = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);

    if (!person) {
      return res.status(404).json({ success: false, message: 'Person not found' });
    }

    const products = await Product.find({ person: req.params.id }).sort({ dateAdded: -1 });

    const totalValue = products.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
    const totalPaid = person.payments.reduce((sum, pay) => sum + pay.amount, 0);
    const pendingAmount = totalValue - totalPaid;

    res.json({
      success: true,
      person,
      products,
      totalValue,
      totalPaid,
      pendingAmount,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid person ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/persons/:id/payments — Add a payment record
const addPayment = async (req, res) => {
  try {
    const { amount, note } = req.body;

    if (amount === undefined || amount === null) {
      return res.status(400).json({ success: false, message: 'Payment amount is required' });
    }

    if (isNaN(amount) || Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: 'Payment amount must be a positive number' });
    }

    const person = await Person.findById(req.params.id);

    if (!person) {
      return res.status(404).json({ success: false, message: 'Person not found' });
    }

    person.payments.push({
      amount: Number(amount),
      note: note?.trim() || '',
      date: new Date(),
    });

    await person.save();

    // Return updated totals
    const products = await Product.find({ person: person._id });
    const totalValue = products.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
    const totalPaid = person.payments.reduce((sum, pay) => sum + pay.amount, 0);
    const pendingAmount = totalValue - totalPaid;

    res.json({
      success: true,
      person,
      totalValue,
      totalPaid,
      pendingAmount,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid person ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/persons/:id — Delete a person and all their linked products
const deletePerson = async (req, res) => {
  try {
    const person = await Person.findById(req.params.id);

    if (!person) {
      return res.status(404).json({ success: false, message: 'Person not found' });
    }

    // Remove all products linked to this person
    await Product.deleteMany({ person: req.params.id });

    // Remove the person
    await Person.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: `Person "${person.name}" and their products have been deleted` });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid person ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOrGetPerson,
  getAllPersons,
  getPersonProfile,
  addPayment,
  deletePerson,
};
