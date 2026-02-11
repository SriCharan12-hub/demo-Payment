
// Function to load Razorpay Script
export const loadRazorpay = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

// Function to handle payment
export const handlePayment = async (amount, token) => {
    console.log("handlePayment called with amount:", amount);
    const res = await loadRazorpay();

    if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        return;
    }
    console.log("Razorpay loaded");

    try {
        // 1. Create Order on Backend
        console.log("Fetching create-order...");
        const orderRes = await fetch("http://localhost:5987/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: amount })
        });
        
        console.log("Order response status:", orderRes.status);
        const orderData = await orderRes.json();
        console.log("Order data:", orderData);

        if (!orderData.id) {
            alert("Failed to create order. Please try again.");
            return;
        }

        // 2. Open Razorpay Checktout
        const options = {
            key: "rzp_test_SBjgUiAL2qDOF8", // key_id from backend .env
            amount: orderData.amount,
            currency: "INR",
            name: "The Golden Spoon",
            description: "Food Order Payment",
            order_id: orderData.id,
            handler: async function (response) {
                console.log("Payment successful, verifying...", response);
                // 3. Verify Payment on Backend
                const verifyRes = await fetch("http://localhost:5987/verify-payment", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(response)
                });
                const verifyData = await verifyRes.json();

                if (verifyData.success) {
                    alert("Payment Verified Successfully!");
                    // Handle success (e.g., clear cart, show success message)
                } else {
                    alert("Payment Verification Failed");
                }
            },
            theme: { color: "#f97316" }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();

    } catch (error) {
        console.error("Payment error", error);
        alert("Something went wrong during payment: " + error.message);
    }
};
