import { useState } from "react";

import "./App.css";

function App() {
  const [incomeSource, setIncomeSource] = useState("Salary");
  const [date, setDate] = useState("");
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [incomes, setIncomes] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  const handleSave = () => {
    const newIncome = {
      source,
      amount: Number(amount),
      category: incomeSource,
      date,
    };

    setIncomes([...incomes, newIncome]);

    setSource("");
    setAmount("");
    setIncomeSource("Salary");
    setDate("");
  };

  const totalIncome = incomes.reduce(
    (total, income) => total + income.amount,
    0,
  );
  const totalTransactions = incomes.length;
  const highestIncome =
    incomes.length > 0
      ? Math.max(...incomes.map((income) => income.amount))
      : 0;
  const averageIncome =
    incomes.length > 0 ? totalIncome / totalTransactions : 0;

  const filteredIncomes =
    filterCategory === "All"
      ? incomes
      : incomes.filter((income) => income.category === filterCategory);
  return (
    <>
      <h1>Income Tracker</h1>
      <div>
        <div>
          <h2>Add Income</h2>
          <div>
            <div>
              <p>Source of Income : </p>
              <input
                type="text"
                placeholder="Source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            <div>
              <p>Amount : </p>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div>
          <p>Category : </p>
          <select
            value={incomeSource}
            onChange={(e) => setIncomeSource(e.target.value)}
          >
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Business">Business</option>
            <option value="Investments">Investments</option>
          </select>
        </div>

        <div>
          <label>Date : </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button onClick={handleSave}>Save</button>

        <div>
          <div className="cards">
            <div className="card">
              <h3>Total Income</h3>
              <p>₱{totalIncome.toLocaleString()}</p>
            </div>

            <div className="card">
              <h3>Transactions : </h3>
              <p>{totalTransactions}</p>
            </div>

            <div className="card">
              <h3>Highest Income : </h3>
              <p>₱{highestIncome.toLocaleString()}</p>
            </div>

            <div className="card">
              <h3>Average Income : </h3>
              <p>₱{averageIncome.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Business">Business</option>
            <option value="Investments">Investments</option>
          </select>
        </div>
        <div>
          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Source</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredIncomes.map((income, index) => (
                <tr key={index}>
                  <td>{income.source}</td>
                  <td>₱{income.amount}</td>
                  <td>{income.category}</td>
                  <td>{income.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
