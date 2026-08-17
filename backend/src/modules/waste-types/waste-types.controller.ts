import { Request, Response } from 'express';
import { wasteTypeService } from './waste-types.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getWasteTypes = asyncHandler(async (_req: Request, res: Response) => {
  const types = await wasteTypeService.getActiveWasteTypes();
  return sendSuccess(res, types, 'Active waste categories retrieved');
});
