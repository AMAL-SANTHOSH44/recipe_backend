const express = require("express");

const router = express.Router();

const RecipeController = require("./controller/UserController");

router.post("/RecipeAdd", RecipeController.createRecipe);

router.get("/RecipeGet", RecipeController.getRecipe);

module.exports = router;
