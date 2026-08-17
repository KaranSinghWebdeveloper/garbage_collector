export interface CustomerDashboardStats {
  activeSubscription: {
    id: string;
    planName: string;
    status: string;
    nextPickupDate: string;
    timeSlot: string;
  } | null;
  nextPickup: {
    id: string;
    scheduledAt: string;
    status: string;
    pickupType: string;
  } | null;
  totalWeightKg: number;
  ecoPoints: number;
  totalPickupsCompleted: number;
}
