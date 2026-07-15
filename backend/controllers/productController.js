const Product = require('../models/Product');
const Person = require('../models/Person');

// GET /api/products — All products with search, filter, sort, pagination
const getAllProducts = async (req, res) => {
  try {
    const { search, category, sortBy, order, page = 1, limit = 12 } = req.query;

    const filter = {};

    // Search by name (case-insensitive partial match)
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    // Filter by category
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Build sort object
    const sortObj = {};
    if (sortBy) {
      sortObj[sortBy] = order === 'desc' ? -1 : 1;
    } else {
      sortObj.createdAt = -1; // Default: newest first
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('person', 'name brandLabel')
        .sort(sortObj)
        .skip(skip)
        .limit(parseInt(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/products/stats — Dashboard statistics
const getProductStats = async (req, res) => {
  try {
    const [stats] = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          totalRevenue: { $sum: { $multiply: ['$price', '$stock'] } },
          avgPrice: { $avg: '$price' },
          categories: { $addToSet: '$category' },
        },
      },
    ]);

    // Count total persons
    const totalPersons = await Person.countDocuments();

    // Compute total pending across all persons
    const persons = await Person.find();
    let totalPaidAll = 0;
    persons.forEach((p) => {
      totalPaidAll += p.payments.reduce((sum, pay) => sum + pay.amount, 0);
    });

    const totalRevenue = stats ? Math.round(stats.totalRevenue) : 0;
    const totalPending = totalRevenue - totalPaidAll;

    res.json({
      success: true,
      stats: stats
        ? {
            totalProducts: stats.totalProducts,
            totalCategories: stats.categories.length,
            totalRevenue,
            avgPrice: Math.round(stats.avgPrice),
            totalPersons,
            totalPending: Math.max(0, totalPending),
          }
        : {
            totalProducts: 0,
            totalCategories: 0,
            totalRevenue: 0,
            avgPrice: 0,
            totalPersons,
            totalPending: 0,
          },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/products/:id — Single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('person');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid product ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/products — Create product
const createProduct = async (req, res) => {
  try {
    // Validate sizes if provided
    const VALID_SIZES = ['22', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', 'L', 'XL', 'XXL'];
    if (req.body.sizes && Array.isArray(req.body.sizes)) {
      const invalid = req.body.sizes.filter((s) => !VALID_SIZES.includes(s));
      if (invalid.length > 0) {
        return res.status(400).json({ success: false, message: `Invalid size(s): ${invalid.join(', ')}` });
      }
    }

    // Validate person is provided
    if (!req.body.person) {
      return res.status(400).json({ success: false, message: 'A linked person is required' });
    }

    const product = await Product.create(req.body);
    const populated = await Product.findById(product._id).populate('person', 'name brandLabel');

    res.status(201).json({ success: true, product: populated });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/products/:id — Update product
const updateProduct = async (req, res) => {
  try {
    // Validate sizes if provided
    const VALID_SIZES = ['22', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', 'L', 'XL', 'XXL'];
    if (req.body.sizes && Array.isArray(req.body.sizes)) {
      const invalid = req.body.sizes.filter((s) => !VALID_SIZES.includes(s));
      if (invalid.length > 0) {
        return res.status(400).json({ success: false, message: `Invalid size(s): ${invalid.join(', ')}` });
      }
    }

    // Recalculate totalAmount since findByIdAndUpdate skips pre-save hooks
    if (req.body.price !== undefined && req.body.stock !== undefined) {
      req.body.totalAmount = Number(req.body.price) * Number(req.body.stock);
    } else if (req.body.price !== undefined || req.body.stock !== undefined) {
      // Fetch current product to compute with existing values
      const existing = await Product.findById(req.params.id);
      if (existing) {
        const price = req.body.price !== undefined ? Number(req.body.price) : existing.price;
        const stock = req.body.stock !== undefined ? Number(req.body.stock) : existing.stock;
        req.body.totalAmount = price * stock;
      }
    }

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('person', 'name brandLabel');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid product ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/products/:id — Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ success: false, message: 'Invalid product ID' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductStats,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
