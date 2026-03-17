const Users = require("../Models/userModel");

exports.createUser = async (req, res) => {
  try {
    const { userName, deadline, description } = req.body;

    if (!userName) {
      res.status(400).json({ message: "userName  is required" });
    } else {
      const newUser = await Users.create({ userName, deadline, description });
      res
        .status(201)
        .json({ Users: newUser, message: "list Successfully Created" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to create list" });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const user = await Users.find();
    res.status(200).json({ user, message: "All List" });
  } catch (error) {
    res.status(500).json({ message: "Failed to Get list" });
  }
};

exports.editUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { userName, deadline, description } = req.body;

    let existUser = await Users.findById(id);

    if (!existUser) {
      res.status(404).json({ message: "cant find the list" });
    } else {
      const updateData = {
        userName,
        deadline,
        description,
      };

      const updateUser = await Users.findByIdAndUpdate(id, updateData, {
        new: true,
      });
      res
        .status(200)
        .json({ user: updateUser, message: "list data updated successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to Edit list" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteUser = await Users.findByIdAndDelete(id);
    if (!deleteUser) {
      res.status(404).json({ message: "Faied to find list with this id" });
    } else {
      res.status(200).json({ message: "Successfully deleted" });
    }
  } catch (error) {
    res.status(500).json({ message: "Failed to delete list" });
  }
};
