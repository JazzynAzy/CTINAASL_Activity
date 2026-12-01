const Contact = require("../models/contactModel");

//for accepting messages from the contact form
const contactController = {
  createMessage: async (request, response) => {
    const { name, email, message } = request.body;
    try {
      const newMessage = new Contact({
        name,
        email,
        message,
      });

      await newMessage.save();
      if (newMessage) {
        response
          .status(201)
          .json({ success: true, message: "Message sent successfully." });
        console.log(`[MESSAGE-CREATION] New message created from: ${email}`); //server-side log
      } else {
        response.status(400).json({
          success: false,
          message:
            "Failed to send message. Please ensure that all fields are filled.",
        });
        console.log(
          `[MESSAGE-CREATION] Failed to create message from: ${email}`,
        ); //server-side log
      }
    } catch (error) {
      console.log("Error creating message:", error);
      response.status(500).json({
        success: false,
        message: "Error sending message.",
        error: error.message,
      });
    }
  },
};

module.exports = contactController;
