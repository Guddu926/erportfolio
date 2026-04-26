import mongoose, { Schema, Document } from 'mongoose';

export interface IQuote extends Document {
  name: string;
  email: string;
  phone: string;
  age: number;
  service: string;
  message?: string;
  status: 'pending' | 'contacted' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

const QuoteSchema: Schema<IQuote> = new Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^\+?[\d\s-]{10,}$/, 'Please enter a valid phone number']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [18, 'You must be at least 18 years old'],
    max: [100, 'Age cannot exceed 100 years']
  },
  service: {
    type: String,
    required: [true, 'Service selection is required'],
    enum: ['seo', 'social', 'content', 'analytics', 'web', 'design', 'marketing']
  },
  message: {
    type: String,
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

QuoteSchema.index({ createdAt: -1 });
QuoteSchema.index({ email: 1 });
QuoteSchema.index({ status: 1 });
QuoteSchema.index({ age: 1 });

export default mongoose.models.Quote || mongoose.model<IQuote>('Quote', QuoteSchema);