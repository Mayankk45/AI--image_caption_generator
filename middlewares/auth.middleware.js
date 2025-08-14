const jwt = require("jsonwebtoken");

async function authanticateUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "unauthorized, no token",
        });
    }

    try {
        const user = jwt.verify(token, process.env.JWT_SECRET_KEY);

        if (!user) {
            return res.status(401).json({
                message: "unauthorized",
            });
        }

        req.user_id = user.id;

        next();
    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
}

module.exports = { authanticateUser };
