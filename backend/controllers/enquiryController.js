import Enquiry from '../models/Enquiry.js';

// @desc    Submit new enquiry
// @route   POST /api/enquiries
// @access  Public
export const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      city,
      propertyType,
      projectType,
      estimatedBudget,
      message,
    } = req.body;

    // Basic validation
    if (!name || !phone || !city) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone number, and city are required',
      });
    }

    const newEnquiry = new Enquiry({
      name,
      phone,
      email,
      city,
      propertyType,
      projectType,
      estimatedBudget,
      message,
    });

    await newEnquiry.save();

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: newEnquiry,
    });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit enquiry. Please try again.',
      error: error.message,
    });
  }
};
