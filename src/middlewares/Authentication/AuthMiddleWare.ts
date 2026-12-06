import { auth } from "../../lib/auth";
import { fromNodeHeaders } from "better-auth/node";
import { Request, Response, NextFunction } from "express";

export const sessionMiddleWare = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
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

(req as any).user = session.user;


  next();
};