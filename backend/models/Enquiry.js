import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    propertyType: {
      type: String,
      enum: ['1BHK', '2BHK', '3BHK', 'Villa', 'Office', 'Other'],
      default: 'Other',
    },
    projectType: {
      type: String,
      trim: true,
    },
    estimatedBudget: {
      type: String,
      enum: [
        'Under ₹5 Lakhs',
        '₹5–10 Lakhs',
        '₹10–20 Lakhs',
        '₹20 Lakhs+',
      ],
      default: 'Under ₹5 Lakhs',
    },
    message: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
