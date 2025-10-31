import  Disbursement  from "../../models/Disbursement.js";

// List all disbursements
export const getDisbursements = async (req, res) => {
  try {
    const disbursements = await Disbursement.find().sort({ date: -1 }).lean();
    res.status(200).json(disbursements);
  } catch (err) {
    res.status(500).json({ message: "Error fetching disbursements", error: err.message });
  }
};

// Get single disbursement by ID
export const getDisbursementById = async (req, res) => {
  try {
    const disbursement = await Disbursement.findById(req.params.id).lean();
    if (!disbursement) return res.status(404).json({ message: "Disbursement not found" });
    res.status(200).json(disbursement);
  } catch (err) {
    res.status(500).json({ message: "Error fetching disbursement", error: err.message });
  }
};

// Create new disbursement
export const createDisbursement = async (req, res) => {
  try {
    const newDisbursement = new Disbursement(req.body);
    await newDisbursement.save();
    res.status(201).json(newDisbursement);
  } catch (err) {
    res.status(400).json({ message: "Error creating disbursement", error: err.message });
  }
};

// Update existing disbursement
export const updateDisbursement = async (req, res) => {
  try {
    // Find the document first
    const disbursement = await Disbursement.findById(req.params.id);
    if (!disbursement) return res.status(404).json({ message: "Disbursement not found" });
    
    // Update fields from request body
    Object.assign(disbursement, req.body);
    
    // Save (this triggers the pre-save hook to recalculate totals)
    await disbursement.save();
    
    res.status(200).json(disbursement);
  } catch (err) {
    res.status(400).json({ message: "Error updating disbursement", error: err.message });
  }
};

// Delete a disbursement
export const deleteDisbursement = async (req, res) => {
  try {
    const deletedDisbursement = await Disbursement.findByIdAndDelete(req.params.id);
    if (!deletedDisbursement) return res.status(404).json({ message: "Disbursement not found" });
    res.status(200).json({ message: "Disbursement deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting disbursement", error: err.message });
  }
};