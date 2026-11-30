const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  language: {
    type: String,
    enum: ['en', 'hi', 'kn', 'ta', 'te'],
    default: 'en'
  },
  phone: {
    type: String,
    trim: true
  },
  dueDate: {
    type: Date
  },
  pregnancyWeek: {
    type: Number,
    min: 1,
    max: 42
  },
  avatar: {
    type: String,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  notifications: {
    email: { type: Boolean, default: true },
    app: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Calculate pregnancy week from due date
userSchema.methods.getPregnancyWeek = function() {
  if (!this.dueDate) return null;
  const today = new Date();
  const dueDate = new Date(this.dueDate);
  const conceptionDate = new Date(dueDate.getTime() - (280 * 24 * 60 * 60 * 1000));
  const weeksPassed = Math.floor((today - conceptionDate) / (7 * 24 * 60 * 60 * 1000));
  return Math.max(1, Math.min(42, weeksPassed));
};

// Virtual for safe user data
userSchema.methods.toSafeObject = function() {
  return {
    _id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    language: this.language,
    phone: this.phone,
    dueDate: this.dueDate,
    pregnancyWeek: this.pregnancyWeek || this.getPregnancyWeek(),
    avatar: this.avatar,
    isActive: this.isActive,
    notifications: this.notifications,
    createdAt: this.createdAt,
    lastLogin: this.lastLogin
  };
};

module.exports = mongoose.model('User', userSchema);
