import { useState } from "react";
import RazorpayPayButton from "./components/RazorpayPayButton";
import "./App.css";

function App() {
  const [details, setDetails] = useState({
    RAZORPAY_KEY_ID: "",
    name: "",
    description: "",
  });

  const [baseUrl, setBaseUrl] = useState("");
  const [createOrderEnd, setCreateOrderEnd] = useState("");
  const [verifyPaymentEnd, setVerifyPaymentEnd] = useState("");

  const [orderBody, setOrderBody] = useState({}); // it is key value pairs for order creation
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <div className="container">
      <h1>Razorpay Client</h1>

      <div className="form">
        <h3>Merchant Details</h3>
        <input
          type="text"
          placeholder="Razorpay Key ID"
          value={details.RAZORPAY_KEY_ID}
          onChange={(e) =>
            setDetails({ ...details, RAZORPAY_KEY_ID: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Business Name"
          value={details.name}
          onChange={(e) => setDetails({ ...details, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Payment Description"
          value={details.description}
          onChange={(e) =>
            setDetails({ ...details, description: e.target.value })
          }
        />

        <h3>Backend URLs</h3>
        <input
          type="text"
          placeholder="Backend Base URL"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
        />
        <input
          type="text"
          placeholder="Order Create Endpoint"
          value={createOrderEnd}
          onChange={(e) => setCreateOrderEnd(e.target.value)}
        />
        <input
          type="text"
          placeholder="Payment Verify Endpoint"
          value={verifyPaymentEnd}
          onChange={(e) => setVerifyPaymentEnd(e.target.value)}
        />

        <h3>User Details</h3>
        <input
          type="text"
          placeholder="User Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Phone"
          value={user.phone}
          onChange={(e) => setUser({ ...user, phone: e.target.value })}
        />
      </div>
      <h3>Order Request body</h3>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Key"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
        />
        <input
          type="text"
          placeholder="Value"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
        />
        <button
          onClick={() => {
            if (!newKey.trim()) return;
            setOrderBody({ ...orderBody, [newKey]: newValue });
            setNewKey("");
            setNewValue("");
          }}
        >
          ➕
        </button>
      </div>

      {/* Show what has been added */}
      <ul>
        {Object.entries(orderBody).map(([key, value]) => (
          <li key={key}>
            {key}: {value}
          </li>
        ))}
      </ul>

      <RazorpayPayButton
        details={details}
        baseUrl={baseUrl}
        createOrderEnd={createOrderEnd}
        verifyPaymentEnd={verifyPaymentEnd}
        orderBody={orderBody}
        user={user}
      />
    </div>
  );
}

export default App;
