// controllers/reportController.js
import Contributor from "../models/Contributor.js";
import Disbursement from "../models/Disbursement.js";
import Expense from "../models/Expense.js";

export const generateReport = async (req, res) => {
  const { type, year, batch, from, to } = req.query;

  const dateFilter = {};
  if (from && to) {
    dateFilter.date = { $gte: new Date(from), $lte: new Date(to) };
  }

  try {
    let data = [];
    let totals = { amount: 0, count: 0 };

    switch (type) {
      /** 1️⃣ ALL TRANSACTIONS **/
      case "all": {
        const [contributors, disbursements, expenses] = await Promise.all([
          Contributor.find(dateFilter).lean(),
          Disbursement.find(dateFilter).lean(),
          Expense.find(dateFilter).lean(),
        ]);

        const transactions = [];

        // 🟢 Contributors
        contributors.forEach(c => {
          transactions.push({
            entity: c.name,
            date: c.date,
            credit: c.contributedAmount,
            amount: c.contributedAmount,
            currency: c.currency || "INR",
            source: "Contributor",
            remarks: c.remarks || "",
          });
        });

        // 🟠 Disbursements
        disbursements.forEach(d => {
          const total =
            (d.secondYearAmount || 0) +
            (d.thirdYearAmount || 0) +
            (d.fourthYearAmount || 0);

          transactions.push({
            entity: `${d.name} (${d.batch})`,
            date: d.date,
            debit: total,
            amount: total,
            currency: d.currency || "INR",
            source: "Disbursement",
            remarks: d.remarks || "",
          });
        });

        // 🔵 Expenses
        expenses.forEach(e => {
          transactions.push({
            entity: e.paidTo || e.description,
            date: e.date,
            debit: e.amount,
            amount: e.amount,
            currency: e.currency || "INR",
            source: `Expense - ${e.category}`,
            remarks: e.remarks || "",
          });
        });

        // Sort all transactions by date
        transactions.sort((a, b) => new Date(a.date) - new Date(b.date));

        totals.amount = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
        totals.count = transactions.length;

        return res.status(200).json({ data: transactions, totals });
      }

      /** 2️⃣ CONTRIBUTIONS **/
      case "contributions": {
        const contributors = await Contributor.find(dateFilter)
          .sort({ date: -1 })
          .lean();

        data = contributors.map(c => ({
          entity: c.name,
          date: c.date,
          amount: c.contributedAmount,
          currency: c.currency || "INR",
          remarks: c.remarks || "",
        }));

        totals.amount = data.reduce((sum, d) => sum + d.amount, 0);
        totals.count = data.length;

        return res.status(200).json({ data, totals });
      }

      /** 3️⃣ CONTRIBUTIONS BY YEAR **/
      case "contributionsByYear": {
        const contributors = await Contributor.find().lean();
        const filtered = year
          ? contributors.filter(c => new Date(c.date).getFullYear() == year)
          : contributors;

        const grouped = filtered.reduce((acc, c) => {
          const yr = new Date(c.date).getFullYear();
          acc[yr] = (acc[yr] || 0) + (c.contributedAmount || 0);
          return acc;
        }, {});

        data = Object.entries(grouped).map(([yr, total]) => ({
          year: yr,
          amount: total,
          currency: "INR",
        }));

        totals.amount = data.reduce((sum, d) => sum + d.amount, 0);
        totals.count = data.length;

        return res.status(200).json({ data, totals });
      }

      /** 4️⃣ DISBURSEMENTS **/
      case "disbursements": {
        const disbursements = await Disbursement.find(dateFilter)
          .sort({ date: -1 })
          .lean();

        data = disbursements.map(d => ({
          beneficiary: d.name,
          batch: d.batch,
          date: d.date,
          amount:
            (d.secondYearAmount || 0) +
            (d.thirdYearAmount || 0) +
            (d.fourthYearAmount || 0),
          currency: d.currency || "INR",
          remarks: d.remarks || "",
        }));

        totals.amount = data.reduce((sum, d) => sum + d.amount, 0);
        totals.count = data.length;

        return res.status(200).json({ data, totals });
      }

      /** 5️⃣ DISBURSEMENTS BY YEAR **/
      case "disbursementsByYear": {
        const disbursements = await Disbursement.find().lean();
        const filtered = year
          ? disbursements.filter(d => new Date(d.date).getFullYear() == year)
          : disbursements;

        const grouped = filtered.reduce((acc, d) => {
          const yr = new Date(d.date).getFullYear();
          const total =
            (d.secondYearAmount || 0) +
            (d.thirdYearAmount || 0) +
            (d.fourthYearAmount || 0);
          acc[yr] = (acc[yr] || 0) + total;
          return acc;
        }, {});

        data = Object.entries(grouped).map(([yr, total]) => ({
          year: yr,
          amount: total,
          currency: "INR",
        }));

        totals.amount = data.reduce((sum, d) => sum + d.amount, 0);
        totals.count = data.length;

        return res.status(200).json({ data, totals });
      }

      /** 6️⃣ DISBURSEMENTS BY BATCH **/
      case "disbursementsByBatch": {
        const disbursements = await Disbursement.find(batch ? { batch } : {}).lean();

        const grouped = disbursements.reduce((acc, d) => {
          const bt = d.batch || "Unknown";
          const total =
            (d.secondYearAmount || 0) +
            (d.thirdYearAmount || 0) +
            (d.fourthYearAmount || 0);
          acc[bt] = (acc[bt] || 0) + total;
          return acc;
        }, {});

        data = Object.entries(grouped).map(([bt, total]) => ({
          batch: bt,
          amount: total,
          currency: "INR",
        }));

        totals.amount = data.reduce((sum, d) => sum + d.amount, 0);
        totals.count = data.length;

        return res.status(200).json({ data, totals });
      }

      default:
        return res.status(400).json({ message: "Invalid report type" });
    }
  } catch (err) {
    console.error("❌ Error generating report:", err);
    return res.status(500).json({
      message: "Error generating report",
      error: err.message,
    });
  }
};
