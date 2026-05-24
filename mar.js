const fullUrl = '/.netlify/functions/verify'; // Relative path ready for production publishing

async function pay(foodName, price) {
    // 1. Ask for their phone number cleanly on the screen
    const phoneNumber = prompt(`Confirm Order: ${foodName}\nPrice: ${price} ETB\n\nPlease enter your Telebirr / CBE phone number to verify:`);
    
    // If they cancel or leave it empty
    if (!phoneNumber) {
        alert("Payment canceled. Phone number is required.");
        return;
    }

    try {
        // 2. Send the phone number and price straight to your live Netlify function
        const response = await fetch(fullUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                price: price,
                phone: phoneNumber.trim()
            })
        });

        const data = await response.json();
        console.log("Server response:", data);

        // 3. ShegerPay automatically searches your business logs for this phone number paying 50 ETB
        if (data && data.verified === true) {
            alert("Payment Verified! Thank you.");
            window.location.href = 'https://maamuus.netlify.app/success.html';
        } else {
            alert("We couldn't verify your transaction yet. Please make sure you completed the transfer on your phone and try clicking the button again.");
        }

    } catch (error) {
        console.error("Network Error:", error);
        alert("Could not connect to the verification server.");
    }
}