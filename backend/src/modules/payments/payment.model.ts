import { Schema, model, type Document, type Types } from "mongoose";
import type {
  CardDetails,
  PaymentMethod,
  PaymentStatus,
  PixDetails,
  StatusHistoryEntry,
} from "./payment.types";

export interface PaymentDocument extends Document {
  _id: Types.ObjectId;
  userId?: Types.ObjectId | null;
  customerName: string;
  customerEmail: string;
  customerCpf: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  gateway: string;
  gatewayPaymentId: string;
  idempotencyKey?: string | null;
  pixDetails?: PixDetails;
  cardDetails?: CardDetails;
  statusHistory: StatusHistoryEntry[];
  createdAt: Date;
  updatedAt: Date;
}

const PixDetailsSchema = new Schema<PixDetails>(
  {
    qrCode: { type: String, required: true },
    qrCodeText: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { _id: false },
);

const CardDetailsSchema = new Schema<CardDetails>(
  {
    last4: { type: String, required: true },
    brand: { type: String, required: true },
    installments: { type: Number, required: true, min: 1, max: 12 },
  },
  { _id: false },
);

const StatusHistoryEntrySchema = new Schema<StatusHistoryEntry>(
  {
    fromStatus: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "EXPIRED", "REFUNDED", null],
      default: null,
    },
    toStatus: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "EXPIRED", "REFUNDED"],
      required: true,
    },
    reason: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false },
);

const PaymentSchema = new Schema<PaymentDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    customerEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    customerCpf: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    method: {
      type: String,
      enum: ["PIX", "CREDIT_CARD"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "EXPIRED", "REFUNDED"],
      default: "PENDING",
      index: true,
    },
    gateway: {
      type: String,
      required: true,
      trim: true,
    },
    gatewayPaymentId: {
      type: String,
      required: true,
      index: true,
    },
    idempotencyKey: {
      type: String,
      sparse: true,
      unique: true,
    },
    pixDetails: {
      type: PixDetailsSchema,
      default: undefined,
    },
    cardDetails: {
      type: CardDetailsSchema,
      default: undefined,
    },
    statusHistory: {
      type: [StatusHistoryEntrySchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const PaymentModel = model<PaymentDocument>("Payment", PaymentSchema);
