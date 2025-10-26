import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const calculateEMI = () => {
    if (!loanAmount || !annualRate || !loanTenure) {
      alert("Please fill in all fields.");
      return;
    }

    const P = parseFloat(loanAmount);
    const annualInterest = parseFloat(annualRate);
    const N = parseInt(loanTenure);

    if (P <= 0 || annualInterest <= 0 || N <= 0) {
      alert("Please enter positive values for all fields.");
      return;
    }

    const R = annualInterest / 12 / 100;

    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayment = emiValue * N;
    const interestPayable = totalPayment - P;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interestPayable.toFixed(2));
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "450px" }}>
        <h2 className="text-center text-primary mb-4">💰 EMI Calculator</h2>

        <div className="mb-3">
          <label className="form-label fw-bold">Loan Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="Enter loan amount"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Annual Interest Rate (%)</label>
          <input
            type="number"
            className="form-control"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            placeholder="Enter annual rate"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Loan Tenure (Months)</label>
          <input
            type="number"
            className="form-control"
            value={loanTenure}
            onChange={(e) => setLoanTenure(e.target.value)}
            placeholder="Enter tenure in months"
          />
        </div>

        <div className="d-grid">
          <button onClick={calculateEMI} className="btn btn-success btn-lg">
            Calculate EMI
          </button>
        </div>

        {emi && (
          <div className="mt-4 bg-light rounded p-3 text-center border border-success">
            <h4 className="text-success mb-3">Calculation Results</h4>
            <p><strong>Loan Amount:</strong> ₹{loanAmount}</p>
            <p><strong>Monthly EMI:</strong> ₹{emi}</p>
            <p><strong>Total Interest:</strong> ₹{totalInterest}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EMICalculator;
