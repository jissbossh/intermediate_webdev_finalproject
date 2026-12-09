function calculateInterest(principal, rate, time) {
    // Convertir valores a números (previene TypeErrors)
    const p = Number(principal);
    const r = Number(rate);
    const t = Number(time);

    if (isNaN(p) || isNaN(r) || isNaN(t) || p < 0 || r < 0 || t < 0) {
        return 0;
    }

    // Fórmula de interés simple: (P * R * T) / 100
    return (p * r * t) / 100;
}

// Prevenir TypeErrors asegurando que el DOM existe
if (typeof document !== 'undefined') {
    document.addEventListener("DOMContentLoaded", () => {
        const calculateBtn = document.getElementById("calculateBtn");
        
        if (calculateBtn) {
            calculateBtn.addEventListener("click", () => {
                const principalInput = document.getElementById("principal");
                const rateInput = document.getElementById("rate");
                const timeInput = document.getElementById("time");
                const resultDisplay = document.getElementById("result");

                if (principalInput && rateInput && timeInput && resultDisplay) {
                    const interest = calculateInterest(
                        principalInput.value, 
                        rateInput.value, 
                        timeInput.value
                    );
                    
                    resultDisplay.innerText = `Interés: ${interest.toFixed(2)}`;
                }
            });
        }
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateInterest };
}