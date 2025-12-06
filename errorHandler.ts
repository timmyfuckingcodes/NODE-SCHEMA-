import { NextFunction } from "express";

const errorHandler = (err: Error, req:  Request, res: Response, next: NextFunction) => {
    return res.status(500).json(err.message); 
};
export default errorHandler;