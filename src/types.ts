/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Appointment {
  id?: string;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  caseType: string;
  description: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g., "11:00 AM - 12:00 PM"
  amount: number; // Always 500
  paymentId?: string;
  paymentStatus: "pending" | "success" | "failed";
  paymentMethod?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id?: string;
  fullName: string;
  rating: number; // 1-5
  comment: string;
  caseType: string;
  date: string;
  isApproved: boolean;
}

export interface Advocate {
  id?: string;
  fullName: string;
  qualification: string;
  experience: number;
  specialization: string;
  mobile: string;
  email: string;
  createdAt?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  };
}
