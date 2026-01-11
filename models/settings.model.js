// models/settings.model.js
const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    // General
    siteName: String,
    siteUrl: String,
    adminEmail: String,
    supportEmail: String,

    // Logo
    logo: { type: String, default: null },

    // Company Info
    companyName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
    postalCode: String,
    taxId: String,
    currency: String,
    timezone: String,

    // Features
    maintenanceMode: Boolean,
    userRegistration: Boolean,
    emailNotifications: Boolean,
    smsNotifications: Boolean,
    autoApproveReviews: Boolean,

    // Security
    twoFactorAuth: Boolean,
    sessionTimeout: Number,
    passwordPolicy: String,
    ipWhitelist: String,

    // Payment
    stripeEnabled: Boolean,
    paypalEnabled: Boolean,
    taxRate: Number,
    shippingCost: Number,
    freeShippingThreshold: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
