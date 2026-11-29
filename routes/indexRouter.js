const { Router } = require("express");
const itemController = require("../controllers/itemController");

const router = Router();

router.get("/", itemController.getItems);

router.get("/new", itemController.newItemGet);
router.post("/new", itemController.newItemPost);

router.get("/edit/:id", itemController.editItemGet);
router.post("/edit/:id", itemController.editItemPost);

router.post("/delete/:id", itemController.deleteItemPost);

module.exports = router;