
import jwt from "jsonwebtoken";

const JWT_SECRET = "fhjbdjdnjsd"; // string + const

export const generateToken = (res, userId) => {
    const token = jwt.sign({ id: userId }, JWT_SECRET, {
        expiresIn: "7d",
    });

    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return token;
};
