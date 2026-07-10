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
    valueDisplay.textContent = '0';
    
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
    footer.style.marginTop = '30px';
    footer.style.color = '#666';
    footer.style.fontSize = '0.9rem';
    footer.textContent = 'Start2Impact - Progetto JavaScript (Counter) di Andrea D\'Ambrosio';
    container.appendChild(footer);
    
    app.appendChild(container);
    
    let counterValue = 0;
    
    incrementBtn.addEventListener('click', function() {
        counterValue++;
        valueDisplay.textContent = counterValue;
    });
    
    decrementBtn.addEventListener('click', function() {
        counterValue--;
        valueDisplay.textContent = counterValue;
    });
    
    resetBtn.addEventListener('click', function() {
        counterValue = 0;
        valueDisplay.textContent = counterValue;
    });
}