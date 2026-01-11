const express = require("express");
const mongoose = require("mongoose");
const Contact = require("../models/Contact");
const { protect, authorize } = require("../middleware/auth");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

/* =====================================================
   POST /api/contact
   Public
===================================================== */
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message, subject } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required",
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
      subject: subject || "General Inquiry",
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: contact,
    });
  } catch (error) {
    console.error("CREATE CONTACT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error while sending message",
    });
  }
});

/* =====================================================
   GET /api/contact
   Admin only
===================================================== */
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("GET CONTACTS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });
  }
});

/* =====================================================
   PUT /api/contact/:id
   Admin only (Update Status)
===================================================== */
router.put("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    /* Validate ObjectId */
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    /* Validate status */
    const allowedStatus = [
      "new",
      "read",
      "pending",
      "replied",
      "spam",
      "closed",
    ];

    if (!status || !allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing status value",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact status updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error("UPDATE CONTACT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update contact",
    });
  }
});

/* =====================================================
   DELETE /api/contact/:id
   Admin only
===================================================== */
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const { id } = req.params;

    /* Validate ObjectId */
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully",
    });
  } catch (error) {
    console.error("DELETE CONTACT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete contact",
    });
  }
});

/* =====================================================
   POST /api/contact/:id/reply
   Admin only (Send reply email)
===================================================== */
router.post("/:id/reply", protect, authorize("admin"), async (req, res) => {
  try {
    const { replyMessage } = req.body;

    if (!replyMessage || replyMessage.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Reply message is required",
      });
    }

    const { id } = req.params;

    /* Validate ObjectId */
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    // Send email using nodemailer
    await sendEmail({
      email: contact.email,
      subject: `Re: ${contact.subject || "Your Inquiry"}`,
      message: replyMessage,
      html: `
        <p>Hello ${contact.name || "Customer"},</p>
        <p>${replyMessage}</p>
        <br/>
        <p>Best regards,<br/>${process.env.FROM_NAME}</p>
      `,
    });

    // Update contact status to replied
    contact.status = "replied";
    await contact.save();

    res.status(200).json({
      success: true,
      message: "Reply email sent successfully",
    });
  } catch (error) {
    console.error("REPLY CONTACT ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send reply email",
    });
  }
});

module.exports = router;
