// Aspetta che la pagina sia caricata
document.addEventListener('DOMContentLoaded', function() {
    createCounter();
});

function createCounter() {
    const app = document.getElementById('app');
    
    const container = document.createElement('div');
    container.id = 'counter-container';
    
    const title = document.createElement('h1');
    title.textContent = 'Counter';
    
    const valueDisplay = document.createElement('div');
    valueDisplay.id = 'value';
    
    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'buttons';
    
    const incrementBtn = document.createElement('button');
    incrementBtn.id = 'increment';
    incrementBtn.textContent = '+';
    
    const decrementBtn = document.createElement('button');
    decrementBtn.id = 'decrement';
    decrementBtn.textContent = '−';
    
    const resetBtn = document.createElement('button');
    resetBtn.id = 'reset';
    resetBtn.textContent = 'Reset';
    
    buttonsContainer.appendChild(decrementBtn);
    buttonsContainer.appendChild(incrementBtn);
    buttonsContainer.appendChild(resetBtn);
    
    container.appendChild(title);
    container.appendChild(valueDisplay);
    container.appendChild(buttonsContainer);
    
    // Footer
    const footer = document.createElement('p');
    footer.className = 'footer';
    footer.textContent = 'Realizzato da Andrea D\'Ambrosio - Progetto Counter Start2Impact';
    container.appendChild(footer);
    
    app.appendChild(container);
    
    let counterValue = 0;
    
    // Carico il valore salvato se esiste
    const savedValue = localStorage.getItem('counterValue');
    if (savedValue !== null) {
        counterValue = parseInt(savedValue, 10);
    }
    
    // Funzione per aggiornare il display e salvare
    function updateDisplay() {
        valueDisplay.textContent = counterValue;
        localStorage.setItem('counterValue', counterValue);
    }
    
    // Mostro subito il valore caricato
    updateDisplay();
    
    incrementBtn.addEventListener('click', function() {
        counterValue++;
        updateDisplay();
    });
    
    decrementBtn.addEventListener('click', function() {
        counterValue--;
        updateDisplay();
    });
    
    resetBtn.addEventListener('click', function() {
        counterValue = 0;
        updateDisplay();
    });
}
