import  Contributor  from "../../models/Contributor.js";

// Get all contributors
export const getContributors = async (req, res) => {
  try {
    const contributors = await Contributor.find().sort({ date: -1 }).lean();
    res.status(200).json(contributors);
  } catch (err) {
    console.error("Error fetching contributors:", err);
    res.status(500).json({ message: "Error fetching contributors", error: err.message });
  }
};

// Get contributor by ID
export const getContributorById = async (req, res) => {
  try {
    const contributor = await Contributor.findById(req.params.id).lean();
    if (!contributor) return res.status(404).json({ message: "Contributor not found" });
    
    res.status(200).json(contributor);
  } catch (err) {
    console.error("Error fetching contributor:", err);
    res.status(500).json({ message: "Error fetching contributor", error: err.message });
  }
};

// Create new contributor
export const createContributor = async (req, res) => {
  try {
    const { name, date, contributedAmount, debitAmount, remarks, currency } = req.body;
    
    // Basic validation
    if (!name || !date) {
      return res.status(400).json({ message: "Name and date are required" });
    }

    // Make sure amounts are numbers
    const contributorData = {
      name,
      date,
      contributedAmount: Number(contributedAmount) || 0,
      debitAmount: Number(debitAmount) || 0,
      remarks: remarks || "",
      currency: currency || "INR"  // FIXED: Changed from "Rs" to "INR"
    };

    const newContributor = new Contributor(contributorData);
    await newContributor.save();
    
    res.status(201).json(newContributor);
  } catch (err) {
    console.error("Error creating contributor:", err);
    res.status(400).json({ message: "Error creating contributor", error: err.message });
  }
};

// Update contributor
export const updateContributor = async (req, res) => {
  try {
    const { contributedAmount, debitAmount, ...otherData } = req.body;
    
    // Convert amounts to numbers if they exist
    const updateData = {
      ...otherData
    };
    
    if (contributedAmount !== undefined) {
      updateData.contributedAmount = Number(contributedAmount);
    }
    if (debitAmount !== undefined) {
      updateData.debitAmount = Number(debitAmount);
    }

    const updatedContributor = await Contributor.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedContributor) return res.status(404).json({ message: "Contributor not found" });
    
    res.status(200).json(updatedContributor);
  } catch (err) {
    console.error("Error updating contributor:", err);
    res.status(400).json({ message: "Error updating contributor", error: err.message });
  }
};

// Delete contributor
export const deleteContributor = async (req, res) => {
  try {
    const deletedContributor = await Contributor.findByIdAndDelete(req.params.id);
    if (!deletedContributor) return res.status(404).json({ message: "Contributor not found" });
    
    res.status(200).json({ message: "Contributor deleted successfully" });
  } catch (err) {
    console.error("Error deleting contributor:", err);
    res.status(500).json({ message: "Error deleting contributor", error: err.message });
  }
};