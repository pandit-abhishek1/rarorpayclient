import React from "react";
const RazorpayPayButton = ({
  details,
  baseUrl,
  createOrderEnd,
  verifyPaymentEnd,
  orderBody,
  user,
}) => {
  const [amount, setAmount] = React.useState(orderBody.amount || 100); // default amount
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (document.getElementById("razorpayScript")) {
        return resolve(true); // script already loaded
      }
      const script = document.createElement("script");
      script.id = "razorpayScript";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const createOrder = async () => {
    const url = `${baseUrl}${createOrderEnd}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderBody),
    });
    return res.json();
  };

  const verifyPayment = async (data) => {
    const url = `${baseUrl}${verifyPaymentEnd}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  };

  const handlePayment = async () => {
    if (!details.RAZORPAY_KEY_ID || !baseUrl) {
      alert("Please fill required data!");
      return;
    }

    const scriptLoaded = await loadRazorpay();
    if (!scriptLoaded) {
      alert("Razorpay failed to load. Check network.");
      return;
    }

    // Create order from backend
    const order = await createOrder();
    if (!order.data.orderId) {
      alert("Order creation failed");
      return;
    }
    setAmount(order.data.amount);
    const options = {
      key: details.RAZORPAY_KEY_ID,
      amount: order.data.amount,
      currency: order.data.currency || "INR",
      name: details.name || "My Store",
      description: details.description || "Payment",
      order_id: order.data.orderId,
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone
      },
      handler: async function (response) {
        console.log("Payment Response:", response);
        const verificationResult = await verifyPayment({
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            meta: order.data.meta || {},
        });
        alert(
          verificationResult.success
            ? "Payment Verified Successfully!"
            : "Verification Failed"
        );
      },
      theme: { color: "#3399cc" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <button className="payButton" onClick={handlePayment}>
      Pay ₹{amount}
    </button>
  );
};

export default RazorpayPayButton;
