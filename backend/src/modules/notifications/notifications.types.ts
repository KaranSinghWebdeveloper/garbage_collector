export interface NotificationEntity {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  data?: Record<string, any> | null;
  is_read: boolean;
  read_at?: Date | null;
  created_at: Date;
}
