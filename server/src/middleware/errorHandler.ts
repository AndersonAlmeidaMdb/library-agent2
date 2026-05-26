import { Request, Response, NextFunction } from 'express';

export interface ApiError extends Error {
    statusCode?: number;
}

export function errorHandler(
    err: ApiError,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    const status = err.statusCode ?? 500;
    res.status(status).json({
        error: err.message ?? 'Internal Server Error',
    });
}
