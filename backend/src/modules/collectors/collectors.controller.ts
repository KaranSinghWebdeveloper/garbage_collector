import { Request, Response } from 'express';
import { collectorService } from './collectors.service.js';
import { sendSuccess } from '../../utils/response.js';
import { asyncHandler } from '../../utils/async-handler.js';

export const getDashboardStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await collectorService.getDashboardStats(req.user!.id);
  return sendSuccess(res, stats, 'Collector dashboard metrics retrieved');
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const profile = await collectorService.getProfile(req.user!.id);
  return sendSuccess(res, profile, 'Collector profile retrieved');
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.updateProfile(req.user!.id, req.body);
  return sendSuccess(res, updated, 'Collector profile updated');
});

export const updateAvailability = asyncHandler(async (req: Request, res: Response) => {
  const { availability_status } = req.body;
  const result = await collectorService.updateAvailability(req.user!.id, availability_status);
  return sendSuccess(res, result, 'Collector duty status updated');
});

export const updateLocation = asyncHandler(async (req: Request, res: Response) => {
  const { latitude, longitude } = req.body;
  const result = await collectorService.updateLocation(req.user!.id, latitude, longitude);
  return sendSuccess(res, result, 'Collector live GPS coordinates updated');
});

export const getAssignedJobs = asyncHandler(async (req: Request, res: Response) => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

  const result = await collectorService.getAssignedJobs(req.user!.id, page, limit);
  return sendSuccess(res, result, 'Assigned collector jobs feed retrieved');
});

export const getJobById = asyncHandler(async (req: Request, res: Response) => {
  const job = await collectorService.getJobById(req.params.id, req.user!.id);
  return sendSuccess(res, job, 'Collector job details retrieved');
});

export const acceptJob = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.acceptJob(req.params.id, req.user!.id);
  return sendSuccess(res, updated, 'Collector accepted job request');
});

export const cancelAcceptance = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.cancelAcceptance(req.params.id, req.user!.id);
  return sendSuccess(res, updated, 'Collector cancelled acceptance');
});

export const rejectJob = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.transitionJobStatus(req.params.id, 'CANCELLED', req.user!.id);
  return sendSuccess(res, updated, 'Collector rejected assigned job');
});

export const startJob = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.transitionJobStatus(req.params.id, 'ON_THE_WAY', req.user!.id);
  return sendSuccess(res, updated, 'Collector started route (ON_THE_WAY)');
});

export const arriveJob = asyncHandler(async (req: Request, res: Response) => {
  const updated = await collectorService.transitionJobStatus(req.params.id, 'ARRIVED', req.user!.id);
  return sendSuccess(res, updated, 'Collector arrived at doorstep (ARRIVED)');
});

export const completeJob = asyncHandler(async (req: Request, res: Response) => {
  const otp = req.body.otp || req.body.pickup_otp;
  const updated = await collectorService.transitionJobStatus(req.params.id, 'COLLECTED', req.user!.id, otp);
  return sendSuccess(res, updated, 'Collector completed pickup (COLLECTED)');
});

export const getEarnings = asyncHandler(async (req: Request, res: Response) => {
  const earnings = await collectorService.getEarnings(req.user!.id);
  return sendSuccess(res, earnings, 'Collector earnings ledger retrieved');
});
