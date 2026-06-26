export type ClientStatus = 'active' | 'paused' | 'single_month' | 'tap' | 'tap_retainer' | 'assisted' | 'cancelled';
export type SubscriptionType = 'premium' | 'single_month' | 'tap_retainer' | 'assisted';
export type PaymentMethod = 'venmo' | 'paypal' | 'zelle';
export type TripType = 'reserve_block' | '2_day' | '3_day' | '4_day' | 'day_trip' | 'overnight';
export type TripStatus = 'active' | 'sold' | 'cancelled' | 'expired';
export type RotationGroup = 'A' | 'B' | 'C' | 'D';
export type UserRole = 'admin' | 'operations' | 'client';
export type AppPage = 'landing' | 'login' | 'crm';

export interface TripSale {
  id: string;
  dateSold: string;
  amount: number;
}

export interface Trip {
  id: string;
  clientId: string;
  startDate: string;
  endDate: string;
  tripType: TripType;
  status: TripStatus;
  sale?: TripSale;
}

export interface MessageLog {
  id: string;
  clientId: string;
  type: string;
  subject: string;
  sentAt: string;
  preview: string;
}

export interface InternalNote {
  id: string;
  clientId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface AdminFlag {
  id: string;
  clientId: string;
  type: 'missing_data' | 'missing_payment' | 'unusual';
  message: string;
  resolved: boolean;
}

export interface ActivityItem {
  id: string;
  icon: string;
  text: string;
  time: string;
  color: string;
}

export interface Client {
  id: string;
  employeeNumber: string;
  base: string;
  cwaName: string;
  legalName: string;
  email: string;
  phone: string;
  paymentMethod: PaymentMethod;
  paymentHandle: string;
  rotationGroup: RotationGroup;
  monthlyEstimate: number;
  amountPaid: number;
  subscriptionType: SubscriptionType;
  status: ClientStatus;
  rtMonth: string;
  trips: Trip[];
  notes: InternalNote[];
  messages: MessageLog[];
  flags: AdminFlag[];
  createdAt: string;
  avatar: string;
  satisfaction: number; // 1-5 star rating
  lifetimeValue: number;
  monthsActive: number;
}
