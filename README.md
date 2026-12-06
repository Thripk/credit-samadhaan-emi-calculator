
# Credit Samadhaan – Loan EMI Calculator

A responsive Loan EMI Calculator built using React.js. This application helps users calculate their monthly Equated Monthly Instalment (EMI), total interest, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

The application includes input validation, real-time error feedback after form submission, EMI calculations, and a reset option to clear all inputs and results.

## Features

- Enter loan amount in Indian Rupees (INR).
- Enter annual interest rate between 0% and 30%.
- Enter loan tenure in whole years, up to a maximum of 30 years.
- Input validation with clear inline error messages.
- Calculate monthly EMI using the standard reducing-balance method.
- Display total principal, total interest, and total payment.
- Supports zero-interest loan calculations.
- Reset button to clear all input fields, validation errors, and calculation results.
- Automatically resets previous calculation results when an input is changed.
- Displays validation errors while correcting inputs after form submission.
- Currency formatting using Indian Rupees (INR).
- Responsive user interface for desktop, tablet, and mobile devices.

## Technologies Used

- **React.js** – Building the user interface and managing component state.
- **JavaScript (ES6+)** – EMI calculations and validation logic.
- **HTML5** – Application structure.
- **CSS3** – Styling, layout, and responsive design.
- **Vite** – Development server and build tool.
- **Lucide React** – Icons used in the application.

## React Concepts and Functions Used

### 1. useState Hook

The React `useState` hook is used to manage input values, calculation results, and validation states.

The application uses the following state variables:

| State | Purpose |
|---|---|
| `amount` | Stores the loan amount. |
| `rate` | Stores the annual interest rate. |
| `tenure` | Stores the loan duration in years. |
| `emi` | Stores the calculated monthly EMI. |
| `totalInterest` | Stores the total interest payable. |
| `totalPayment` | Stores the total repayment amount. |
| `errors` | Stores validation error messages for each input. |
| `hasSubmitted` | Tracks whether the user has submitted the form. |

### 2. validateField()

Validates individual input fields.

Validation includes:

- Checks whether the field is empty.
- Checks whether the entered value is a valid number.
- Ensures the loan amount is greater than zero.
- Ensures the interest rate is between 0% and 30%.
- Ensures the loan tenure is a whole number greater than zero and does not exceed 30 years.

### 3. handleChange()

Handles changes in the input fields.

- Updates the corresponding React state.
- Clears previous EMI calculation results when an input changes.
- Updates validation errors after the form has been submitted.

### 4. validateForm()

Validates all three input fields before calculating EMI.

- Calls `validateField()` for each input.
- Updates the validation error state.
- Prevents calculation if any field contains an error.

### 5. formatCurrency()

Uses JavaScript's `Intl.NumberFormat()` to format numerical values as Indian Rupee currency (INR).

Example: `₹5,00,000.00`

### 6. handleSubmit()

Handles the Calculate My EMI button click.

- Calls `validateForm()` to check all inputs.
- Stops the calculation if validation fails.
- Calls `calculateEMI()` when all inputs are valid.

### 7. calculateEMI()

Calculates the monthly EMI, total interest, and total repayment amount.

- Converts the annual interest rate into a monthly interest rate.
- Converts the loan tenure from years into months.
- Calculates EMI using the reducing-balance formula.
- Handles zero-interest calculations separately.
- Updates the result states using React's `useState`.

### 8. handleReset()

Handles the Reset button click.

- Clears the loan amount.
- Clears the interest rate.
- Clears the loan tenure.
- Resets monthly EMI, total interest, and total payment to zero.
- Clears all validation errors.
- Resets the form submission state.

## EMI Calculation Formula

For an interest-bearing loan, the EMI is calculated using the standard reducing-balance formula:

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate (Annual interest rate / 12 / 100)
- N = Total number of monthly instalments (Loan tenure in years × 12)

For a zero-interest loan:

EMI = Principal Amount / Total Number of Months

The total repayment and interest are calculated as:

- Total Payment = Monthly EMI × Total Number of Months
- Total Interest = Total Payment - Principal Amount

## Input Validation

The calculator includes the following validation rules:

| Field | Validation |
|---|---|
| Loan Amount | Required and must be greater than zero. |
| Annual Interest Rate | Required and must be between 0% and 30%. |
| Loan Tenure | Required, must be a whole number greater than zero, and cannot exceed 30 years. |

Invalid inputs display appropriate inline error messages.

**Note:** The 30% maximum interest rate is an application-level validation limit implemented for this assignment. It is not a universal legal restriction on lending rates.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd credit-samadhaan
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

### 5. Build for production

```bash
npm run build
```

## Project Structure

```text
credit-samadhaan/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Project Purpose

This project was developed as part of the Frontend Developer technical assignment for Credit Samadhaan.

The objective is to build a simple and user-friendly EMI calculator using React.js, with accurate calculations, proper input validation, responsive styling, and clear presentation of loan details.

## Author

Frontend Developer Assignment – Credit Samadhaan
