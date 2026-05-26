import Order from '../models/Order.js';

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json({
      success: true,
      data: orders,
      message: 'Operation successful'
    });
  } catch (err) {
    next(err);
  }
};
