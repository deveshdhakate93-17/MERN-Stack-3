const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: [
          'Electronics',
          'Clothing',
          'Food',
          'Books',
          'Furniture',
          'Sports',
          'Beauty',
          'Automotive',
          'Toys',
          'Other',
        ],
        message: '{VALUE} is not a valid category',
      },
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    labelName: {
      type: String,
      trim: true,
    },
    dmSize: {
      type: String,
      trim: true,
    },
    sizes: {
      type: [String],
      enum: ['22', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', 'L', 'XL', 'XXL'],
      default: [],
    },
    color: {
      type: String,
      trim: true,
    },
    dateAdded: {
      type: Date,
      default: Date.now,
    },
    paymentDate: {
      type: Date,
    },
    person: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Person',
      required: [true, 'A linked person is required'],
    },
    totalAmount: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compute totalAmount before saving
productSchema.pre('save', function (next) {
  this.totalAmount = this.price * this.stock;
  next();
});

module.exports = mongoose.model('Product', productSchema);
