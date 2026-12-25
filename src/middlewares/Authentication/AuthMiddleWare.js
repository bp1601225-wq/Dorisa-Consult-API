import { auth } from "../../lib/auth";
import { fromNodeHeaders } from "better-auth/node";
export const sessionMiddleWare = async (req, res, next) => {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
    });
    if (!session) {
        return res.status(401).json({
            message: "Authentication Required",
        });
    }
    if (session.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Access denied . . .",
        });
    }
    req.user = session.user;
    next();
};
