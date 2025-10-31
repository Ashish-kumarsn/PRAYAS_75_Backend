import User from "../models/user-model.js";
import Contact from "../models/contact-model.js";
import { DonateMessage } from "../models/donateMessage.model.js";

//get all users logic
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, { password: 0 });
    console.log(users);
    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No Users Found" });
    }
    return res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// single user logic
const getUserById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = await User.findOne({ _id: id }, { password: 0 });
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

// user update logic
const updateUserById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedUserData = req.body;

    const updatedData = await User.updateOne(
      { _id: id },
      {
        $set: updatedUserData,
      }
    );
    return res.status(200).json(updatedData);
  } catch (error) {
    next(error);
  }
};

// user delete logic
const deleteUserById = async (req, res, next) => {
  try {
    const id = req.params.id;
    await User.deleteOne({ _id: id });
    return res.status(200).json({ message: "User Deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

//get all contacts logic
const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find();
    console.log(contacts);
    if (!contacts || contacts.length === 0) {
      return res.status(404).json({ message: "No Contacts Found" });
    }
    return res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

// contact delete logic
const deleteContactById = async (req, res, next) => {
  try {
    const id = req.params.id;
    await Contact.deleteOne({ _id: id });
    return res.status(200).json({ message: "Contact Deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

// mark contact as replied
const markContactAsReplied = async (req, res, next) => {
  try {
    const id = req.params.id;

    // Update the specific contact message
    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { replied: true },
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    return res.status(200).json({
      message: "Contact marked as replied",
      contact: updatedContact,
    });
  } catch (error) {
    next(error);
  }
};


const getAllDonations = async (req, res) => {
  try {
    const messages = await DonateMessage.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch donation messages",
      error: error.message,
    });
  }
};

// Delete a specific donation message
const deleteDonationById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await DonateMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }
    res.status(200).json({ success: true, message: "Donation message deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete donation message",
      error: error.message,
    });
  }
};


export default {
  getAllUsers,
  getAllContacts,
  deleteUserById,
  getUserById,
  updateUserById,
  deleteContactById,
  markContactAsReplied, 
  getAllDonations,
  deleteDonationById,
};