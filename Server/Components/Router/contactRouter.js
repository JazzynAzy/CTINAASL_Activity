const router = require("express").Router();
const contactController = require("../Controller/contactController");

router.post('/create', contactController.createMessage);

module.exports = router;