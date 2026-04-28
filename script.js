// Replace with your actual API key
const API_KEY = 'your_api_key_here';

async function convertCurrency() {
    const amount = document.getElementById('amount').value;
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    
    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    try {
        // Using exchangerate-api.com (free tier available)
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
        );
        const data = await response.json();
        
        const rate = data.rates[toCurrency];
        const result = (amount * rate).toFixed(2);
        
        document.getElementById('result').textContent = 
            new Intl.NumberFormat().format(result);
    } catch (error) {
        console.error('Error:', error);
        alert('Error fetching exchange rates');
    }
}

// Convert on Enter key press
document.getElementById('amount').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') convertCurrency();
});