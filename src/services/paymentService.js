import { placeholderRequest } from "./apiClient";

export const paymentService = {
  createPaymentIntent: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/payments/intents",
      payload,
      data: { clientSecret: "demo_client_secret", amount: payload.amount }
    }),
  confirmPayment: (payload) =>
    placeholderRequest({
      method: "POST",
      url: "/payments/confirm",
      payload,
      data: { status: "success", reference: `PAY-${Date.now()}` }
    })
};
