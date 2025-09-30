const paymentService = require("../services/paymentService");

exports.createPayment = async (req, res) => {
  try {
    const paymentData = req.body;

    const paymentResult = await paymentService.createPaymentService(
      paymentData
    );

    res.status(201).json({
      message: `Pago procesado. Estado: ${paymentResult.estado}`,
      payment: paymentResult,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getPaymentByUser = async (req, res) => {
  try {
    const { userId } = req.query;
    const payments = await paymentService.getPaymentsByUserService(userId);
    res.status(200).json(payments);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
