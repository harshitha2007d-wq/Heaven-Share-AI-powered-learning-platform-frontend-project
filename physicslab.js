// physics_lab.js
// This JS file is for Physics Lab simulation

// Function to calculate current using Ohm's Law
function calculateCurrent() {
    const voltageInput = document.getElementById('voltage');
    const resistanceInput = document.getElementById('resistance');
    const outputDiv = document.getElementById('output');

    const V = parseFloat(voltageInput.value);
    const R = parseFloat(resistanceInput.value);

    if (isNaN(V) || isNaN(R) || R === 0) {
        outputDiv.innerHTML = `<span style="color:red">Please enter valid numbers (R ≠ 0)</span>`;
        return;
    }

    const I = V / R;
    outputDiv.innerHTML = `Current (I) = <span style="color:yellow">${I.toFixed(2)} A</span>`;
}

// Additional Features: Voltage drop simulation
function calculateVoltageDrop() {
    const I = parseFloat(document.getElementById('current').value);
    const R = parseFloat(document.getElementById('resistance_vd').value);
    const outputVD = document.getElementById('output_vd');

    if (isNaN(I) || isNaN(R)) {
        outputVD.innerHTML = `<span style="color:red">Enter valid numbers</span>`;
        return;
    }

    const V_drop = I * R;
    outputVD.innerHTML = `Voltage Drop (V) = <span style="color:orange">${V_drop.toFixed(2)} V</span>`;
}

// Add Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const btnCurrent = document.getElementById('btnCurrent');
    if(btnCurrent) btnCurrent.addEventListener('click', calculateCurrent);

    const btnVoltageDrop = document.getElementById('btnVoltageDrop');
    if(btnVoltageDrop) btnVoltageDrop.addEventListener('click', calculateVoltageDrop);
});