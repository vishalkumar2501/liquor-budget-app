const User = require('../models/User');
const { generateToken } = require('../middleware/authMiddleware');
const { validateDrinkingAge } = require('../config/stateRules');

/**
 * @route   POST /api/auth/send-otp
 * @desc    Send OTP for phone login (Dummy OTP: 1234)
 * @access  Public
 */
const sendOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;

    if (!phone || typeof phone !== 'string' || phone.trim().length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid 10-digit mobile phone number.'
      });
    }

    const cleanPhone = phone.trim();
    // In production, integrate with SMS Gateway (e.g., Twilio, Gupshup, Fast2SMS)
    const dummyOtp = process.env.DUMMY_OTP || '1234';

    console.log(`[Auth] OTP generated for ${cleanPhone}: ${dummyOtp}`);

    return res.status(200).json({
      success: true,
      message: 'OTP sent successfully to your mobile number.',
      otp: dummyOtp // Provided for development testing convenience
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Verify OTP and return JWT token + user profile
 * @access  Public
 */
const verifyOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        error: 'Phone number and OTP are required.'
      });
    }

    const cleanPhone = phone.trim();
    const cleanOtp = String(otp).trim();
    const dummyOtp = process.env.DUMMY_OTP || '1234';

    // Verify OTP against dummy OTP
    if (cleanOtp !== dummyOtp) {
      return res.status(400).json({
        success: false,
        error: `Invalid OTP. Please enter the valid code (${dummyOtp}).`
      });
    }

    // Find or create user
    let user = await User.findOne({ phone: cleanPhone });
    let isNewUser = false;

    if (!user) {
      user = await User.create({
        phone: cleanPhone,
        walletBalance: 0,
        budget: {
          minBottlePrice: 500,
          maxBottlePrice: 5000,
          monthlyLimit: 5000,
          annualLimit: 60000,
          alertAt80: true,
          hardStopAt100: false
        },
        linkedAccount: {
          type: 'NONE',
          maskedIdentifier: '',
          bankName: '',
          isVerified: false
        },
        subscription: {
          plan: 'FREE',
          billingCycle: 'NONE'
        }
      });
      isNewUser = true;
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: isNewUser ? 'Account registered successfully.' : 'Login successful.',
      token,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/auth/profile-age-verify
 * @desc    Update user profile and verify legal drinking age based on state & DOB
 * @access  Private
 */
const profileAgeVerify = async (req, res, next) => {
  try {
    const { name, email, dob, state, city } = req.body;

    if (!dob || !state) {
      return res.status(400).json({
        success: false,
        error: 'Date of Birth (dob) and State are required for excise legal verification.'
      });
    }

    // Validate legal drinking age compliance
    const ageCheck = validateDrinkingAge(state, dob);

    if (!ageCheck.allowed) {
      return res.status(400).json({
        success: false,
        error: ageCheck.reason,
        details: {
          isDryState: ageCheck.isDryState || false,
          currentAge: ageCheck.age,
          requiredAge: ageCheck.minAge
        }
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found.'
      });
    }

    if (name) user.name = name.trim();
    if (email) user.email = email.trim();
    user.dob = new Date(dob);
    user.state = state.trim();
    if (city) user.city = city.trim();
    user.isAgeVerified = true;
    user.isProfileComplete = Boolean(user.name && user.email && user.state && user.city);

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Age verification successful and profile updated.',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/auth/me
 * @desc    Get currently authenticated user's profile
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-__v');
    return res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendOtp,
  verifyOtp,
  profileAgeVerify,
  getMe
};
