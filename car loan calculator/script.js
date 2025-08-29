function calculatePayment() {
  const loanAmount = parseFloat(document.getElementById('loan-amount').value);
  const interestRate = parseFloat(document.getElementById('interest-rate').value) / 100 / 12; // Convert to monthly interest
  const loanTerm = parseFloat(document.getElementById('loan-term').value) * 12; // Convert to months

  // Error handling
  if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm)) {
    document.getElementById('result').innerHTML = 'Please enter valid numbers for all fields.';
    return;
  }

  const monthlyPayment = (loanAmount * interestRate * Math.pow(1 + interestRate, loanTerm)) / (Math.pow(1 + interestRate, loanTerm) - 1);

  document.getElementById('result').innerHTML = `Your monthly payment is: $${monthlyPayment.toFixed(2)}`;
}
