import { useState } from "react";
import "./App.css";
import { handlePayment } from "./frontend_payment";

function App() {
  const [amount, setAmount] = useState(500);

  return (
    <div className="card">
      <h1>Razorpay Payment Demo</h1>
      <div style={{ margin: "20px 0" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ padding: "10px", marginRight: "10px" }}
        />
        <button onClick={() => handlePayment(amount)}>Pay ₹{amount}</button>
      </div>
      <p>Make sure your backend is running on port 5987</p>
    </div>
  );
}

export default App;
