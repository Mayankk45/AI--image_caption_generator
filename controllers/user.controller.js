const userModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerController(req, res) {
    const { name, email, password } = req.body;

    const pass = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        name,
        email,
        password: pass,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY);

    res.cookie(token);

    res.status(201).json({
        user,
    });
}

async function loginController(req, res) {
    const { name, password } = req.body;

    const user = await userModel.findOne({ name });

    if (!user) {
        return res.status(400).json({
            message: "name not found",
        });
    }

    const isPassValid = await bcrypt.compare(password, user.password);

    if (!isPassValid) {
        return res.status(400).json({
            message: "icorrect password",
        });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY);
    res.cookie("token", token);

    res.status(200).json({
        message: "Login successfull",
        user,
    });
}

module.exports = { registerController, loginController };
