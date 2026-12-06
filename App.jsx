
import { useState } from "react";
import "./App.css";
import { Calculator, RotateCcw } from "lucide-react";

function App() {
  // Input values
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  // Calculation results
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  // Validation
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Validate individual fields
  const validateField = (name, value) => {
    const number = Number(value);

    if (value.trim() === "") {
      return "This field is required.";
    }

    if (!Number.isFinite(number)) {
      return "Please enter a valid number.";
    }

    if (name === "amount") {
      if (number <= 0) {
        return "Loan amount must be greater than zero.";
      }
    }

    if (name === "rate") {
      if (number < 0) {
        return "Interest rate cannot be negative.";
      }

      if (number > 30) {
        return "Interest rate cannot exceed 30%.";
      }
    }

    if (name === "tenure") {
      if (number <= 0) {
        return "Loan tenure must be greater than zero.";
      }

      if (number > 30) {
        return "Loan tenure cannot exceed 30 years.";
      }

      if (!Number.isInteger(number)) {
        return "Please enter tenure in whole years.";
      }
    }

    return "";
  };

  // Handle input changes
  const handleChange = (name, value) => {
    if (name === "amount") setAmount(value);
    if (name === "rate") setRate(value);
    if (name === "tenure") setTenure(value);

    // Reset previous calculation results
    setEmi(0);
    setTotalInterest(0);
    setTotalPayment(0);

    // Update validation errors after form submission
    if (hasSubmitted) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: validateField(name, value),
      }));
    }
  };

  // Validate all fields
  const validateForm = () => {
    setHasSubmitted(true);

    const newErrors = {
      amount: validateField("amount", amount),
      rate: validateField("rate", rate),
      tenure: validateField("tenure", tenure),
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(
      (error) => error !== ""
    );
  };

  // Format currency
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  // Calculate button
  const handleSubmit = () => {
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    calculateEMI();
  };

  // Calculate EMI
  const calculateEMI = () => {
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    let monthlyEMI;

    if (monthlyRate === 0) {
      monthlyEMI = principal / months;
    } else {
      monthlyEMI =
        (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = monthlyEMI * months;
    const totalInterest = totalPayment - principal;

    setEmi(monthlyEMI);
    setTotalInterest(totalInterest);
    setTotalPayment(totalPayment);
  };

  // Reset all inputs and results
  const handleReset = () => {
    setAmount("");
    setRate("");
    setTenure("");

    setEmi(0);
    setTotalInterest(0);
    setTotalPayment(0);

    setErrors({});
    setHasSubmitted(false);
  };

  return (
    <div className="website">

      {/* Header */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="brand">
            <img
              src="https://creditsamadhaan.com/_next/image/?url=%2Fbrand%2Fcredit-samadhaan-logo.png&w=3840&q=75"
              alt="Credit Samadhaan"
            />
          </a>

          <span className="nav-title">Loan EMI Calculator</span>
        </div>
      </nav>

      {/* Main Calculator */}
      <main className="calculator-page">

        <div className="section-heading">
          <span className="section-label">
            SMART LOAN PLANNING
          </span>

          <h1>Plan Your Loan. Know Your EMI.</h1>

          <p>
            Calculate your monthly EMI, understand your total
            interest, and make smarter financial decisions
            with confidence.
          </p>
        </div>

        <div className="calculator-card">

          {/* Input Form */}
          <div className="calculator-form">

            <div className="form-heading">
              <div>
                <span className="step-label">
                  YOUR LOAN DETAILS
                </span>
                <h3>Enter loan information</h3>
              </div>

              <div className="form-icon">
                <Calculator size={24} strokeWidth={1.8} />
              </div>
            </div>

            {/* Loan Amount */}
            <div className="form-group">
              <label>Loan Amount</label>

              <div className={`input-wrapper ${errors.amount ? "input-error" : ""}`}>
                <span className="input-prefix">₹</span>

                <input
                  type="number"
                  min="0"
                  placeholder="Enter loan amount"
                  value={amount}
                  onChange={(e) =>
                    handleChange("amount", e.target.value)
                  }
                  aria-invalid={Boolean(errors.amount)}
                />
              </div>

              {errors.amount ? (
                <small className="error-text">{errors.amount}</small>
              ) : (
                <small>Enter the amount you wish to borrow</small>
              )}
            </div>

            {/* Interest Rate */}
            <div className="form-group">
              <label>Annual Interest Rate</label>

              <div className={`input-wrapper ${errors.rate ? "input-error" : ""}`}>
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.01"
                  placeholder="Enter interest rate"
                  value={rate}
                  onChange={(e) =>
                    handleChange("rate", e.target.value)
                  }
                  aria-invalid={Boolean(errors.rate)}
                />

                <span className="input-suffix">%</span>
              </div>

              {errors.rate ? (
                <small className="error-text">{errors.rate}</small>
              ) : (
                <small>Interest rate charged per year (0–30%)</small>
              )}
            </div>

            {/* Loan Tenure */}
            <div className="form-group">
              <label>Loan Tenure</label>

              <div className={`input-wrapper ${errors.tenure ? "input-error" : ""}`}>
                <input
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  placeholder="Enter loan tenure"
                  value={tenure}
                  onChange={(e) =>
                    handleChange("tenure", e.target.value)
                  }
                  aria-invalid={Boolean(errors.tenure)}
                />

                <span className="input-suffix">Years</span>
              </div>

              {errors.tenure ? (
                <small className="error-text">{errors.tenure}</small>
              ) : (
                <small>Total duration of your loan (maximum 30 years)</small>
              )}
            </div>

            {/* Action Buttons */}
            <div className="form-actions">
              <button
                type="button"
                className="calculate-btn"
                onClick={handleSubmit}
              >
                Calculate My EMI <span>→</span>
              </button>

              <button
                type="button"
                className="reset-btn"
                onClick={handleReset}
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>

            <p className="form-note">
              <span>🔒</span>
              Your information is used only for this calculation.
            </p>

          </div>

          {/* Results */}
          <div className="result-panel">

            <div className="result-heading">
              <div>
                <span className="step-label">YOUR ESTIMATE</span>
                <h3>Loan summary</h3>
              </div>

              <span className="result-badge">EMI Overview</span>
            </div>

            <div className="emi-highlight">
              <span>YOUR MONTHLY EMI</span>
              <h2>{formatCurrency(emi)}</h2>
              <p>Estimated monthly instalment</p>
            </div>

            <div className="result-details">

              <div className="result-row">
                <div className="result-name">
                  <span className="result-symbol">₹</span>
                  <span>Total Principal</span>
                </div>
                <strong>{formatCurrency(Number(amount) || 0)}</strong>
              </div>

              <div className="result-row">
                <div className="result-name">
                  <span className="result-symbol">%</span>
                  <span>Total Interest</span>
                </div>
                <strong>{formatCurrency(totalInterest)}</strong>
              </div>

              <div className="result-row total-row">
                <div className="result-name">
                  <span className="result-symbol">↗</span>
                  <span>Total Payment</span>
                </div>
                <strong>{formatCurrency(totalPayment)}</strong>
              </div>

            </div>

            <div className="result-footer">
              <span className="info-icon">i</span>
              <p>
                This is an estimated calculation. Actual loan
                payments may vary depending on lender terms.
              </p>
            </div>

          </div>

        </div>

        <footer className="footer">
          <p>© 2026 Credit Samadhaan. All rights reserved.</p>
        </footer>

      </main>
    </div>
  );
}

export default App;
