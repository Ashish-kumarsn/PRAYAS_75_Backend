import  Contributor  from "../../models/Contributor.js";
import  Disbursement  from "../../models/Disbursement.js";
import  Expense  from "../../models/Expense.js";

export const getAllTransactions = async (req, res) => {
  try {
    const [contributors, disbursements, expenses] = await Promise.all([
      Contributor.find().lean(),
      Disbursement.find().lean(),
      Expense.find().lean(),
    ]);

    const transactions = [];

    contributors.forEach(c => {
      transactions.push({
        date: c.date,
        name: c.name,
        credit: c.contributedAmount,
        debit: 0,
        source: "Contributor",
      });
    });

    disbursements.forEach(d => {
      const total = (d.secondYearAmount || 0) + (d.thirdYearAmount || 0) + (d.fourthYearAmount || 0);
      transactions.push({
        date: d.date,
        name: d.name,
        credit: 0,
        debit: total,
        source: "Disbursement",
      });
    });

    expenses.forEach(e => {
      transactions.push({
        date: e.date,
        name: e.description,
        credit: 0,
        debit: e.amount,
        source: "Expense",
      });
    });

    // sort by date ascending
    transactions.sort((a, b) => new Date(a.date) - new Date(b.date));

    // compute running balance
    let balance = 0;
    const result = transactions.map(txn => {
      balance += (txn.credit || 0) - (txn.debit || 0);
      return { ...txn, balance };
    });

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Error fetching transactions", error: err.message });
  }
};
