const user = require("../Model/userModel");

exports.createRecipe = async (req, res) => {
  try {
    let userRecipe = req.body;

    const userR = user.create(userRecipe);

    res.status(201).json(userR);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getRecipe = async (req, res) => {
  try {
    const userR = user.find();
    res.status(200).json(userR);
  } catch (error) {
    res.status(500).json(error);
  }
};
