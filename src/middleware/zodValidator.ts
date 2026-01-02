import type { NextFunction, Request, Response } from 'express'
import type { ZodObject } from 'zod'

export const zodMiddleware =
  (zodSchema: ZodObject) => async (req: Request, res: Response, next: NextFunction) => {
    try {
      await zodSchema.parseAsync(req)

      return next()
    } catch (error) {
      next(error)
    }
  }
