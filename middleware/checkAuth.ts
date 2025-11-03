import { Request, Response, NextFunction } from "express";

/*
FIX ME (types) 😭
*/
export const ensureAuthenticated = (
  req: Request & { isAuthenticated(): boolean },
  res: Response,
  next: NextFunction
): void => {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.redirect("/auth/login");
  }
};

/*
FIX ME (types) 😭
*/
export const forwardAuthenticated = (
  req: Request & { isAuthenticated(): boolean },
  res: Response,
  next: NextFunction
): void => {
  if (!req.isAuthenticated()) {
    next();
  } else {
    res.redirect("/dashboard");
  }
};
