const Contact = require("../models/contactModel");

//for accepting messages from the contact form
const contactController = {
  createMessage: async (request, response) => {
    const { name, email, message } = request.body;
    try {
      const newMessage = new Contact({ name, email, message });
      await newMessage.save();
      response.status(201).json({ success: true, message: "Message sent successfully." });
    } catch (error) {
      console.log("Error creating message:", error);
      response.status(500).json({ success: false, message: "Error sending message.", error: error.message });
    }
  },
};

module.exports = contactController;