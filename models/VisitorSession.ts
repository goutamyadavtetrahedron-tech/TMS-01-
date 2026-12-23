import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISessionPage {
  path: string;
  title?: string;
  views: number;
  durationSec: number;
  maxScrollPct: number;
  firstVisitedAt: Date;
  lastVisitedAt: Date;
}

export interface IVisitorSession extends Document {
  sessionId: string;
  visitorId: string;
  landingPage: string;
  exitPage: string;
  referrer: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
    gclid?: string;
    fbclid?: string;
  };
  device?: {
    type?: string;
    browser?: string;
    browserVersion?: string;
    os?: string;
    osVersion?: string;
    architecture?: string;
    model?: string;
    platform?: string;
    screenWidth?: number;
    screenHeight?: number;
    physicalScreenWidth?: number;
    physicalScreenHeight?: number;
    pixelRatio?: number;
    colorDepth?: number;
    cpuCores?: number;
    deviceMemoryGb?: number;
    maxTouchPoints?: number;
    colorScheme?: string;
    language?: string;
    timezone?: string;
  };
  network?: {
    type?: string;
    effectiveType?: string;
    downlinkMbps?: number;
    rttMs?: number;
    saveData?: boolean;
  };
  geo?: {
    ip?: string;
    country?: string;
    region?: string;
    city?: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
    ipTimezone?: string;
    asn?: string;
    isp?: string;
    ipHash?: string;
  };
  startedAt: Date;
  lastActivityAt: Date;
  pageCount: number;
  totalDurationSec: number;
  maxScrollDepthPct: number;
  pages: ISessionPage[];
  microConversions: {
    whatsapp: number;
    phone: number;
    email: number;
    brochure: number;
    modalOpen: number;
    formStart: number;
    search: number;
  };
  convertedLeadIds: mongoose.Types.ObjectId[];
}

const VisitorSessionSchema = new Schema<IVisitorSession>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    visitorId: { type: String, required: true, index: true },
    landingPage: { type: String, default: '/' },
    exitPage: { type: String, default: '/' },
    referrer: { type: String, default: '' },
    utm: {
      source: { type: String, default: '' },
      medium: { type: String, default: '' },
      campaign: { type: String, default: '' },
      term: { type: String, default: '' },
      content: { type: String, default: '' },
      gclid: { type: String, default: '' },
      fbclid: { type: String, default: '' },
    },
    device: {
      type: { type: String, default: 'unknown' },
      browser: { type: String, default: 'Unknown' },
      browserVersion: { type: String, default: '' },
      os: { type: String, default: 'Unknown' },
      osVersion: { type: String, default: '' },
      architecture: { type: String, default: '' },
      model: { type: String, default: '' },
      platform: { type: String, default: '' },
      screenWidth: { type: Number },
      screenHeight: { type: Number },
      physicalScreenWidth: { type: Number },
      physicalScreenHeight: { type: Number },
      pixelRatio: { type: Number },
      colorDepth: { type: Number },
      cpuCores: { type: Number },
      deviceMemoryGb: { type: Number },
      maxTouchPoints: { type: Number },
      colorScheme: { type: String, default: '' },
      language: { type: String, default: '' },
      timezone: { type: String, default: '' },
    },
    network: {
      type: { type: String, default: '' },
      effectiveType: { type: String, default: '' },
      downlinkMbps: { type: Number },
      rttMs: { type: Number },
      saveData: { type: Boolean },
    },
    geo: {
      ip: { type: String, default: '' },
      country: { type: String, default: '' },
      region: { type: String, default: '' },
      city: { type: String, default: '' },
      postalCode: { type: String, default: '' },
      latitude: { type: Number },
      longitude: { type: Number },
      ipTimezone: { type: String, default: '' },
      asn: { type: String, default: '' },
      isp: { type: String, default: '' },
      ipHash: { type: String, default: '' },
    },
    startedAt: { type: Date, default: Date.now, index: true },
    lastActivityAt: { type: Date, default: Date.now, index: true },
    pageCount: { type: Number, default: 0 },
    totalDurationSec: { type: Number, default: 0 },
    maxScrollDepthPct: { type: Number, default: 0 },
    pages: [
      {
        path: { type: String, required: true },
        title: { type: String, default: '' },
        views: { type: Number, default: 1 },
        durationSec: { type: Number, default: 0 },
        maxScrollPct: { type: Number, default: 0 },
        firstVisitedAt: { type: Date, default: Date.now },
        lastVisitedAt: { type: Date, default: Date.now },
      },
    ],
    microConversions: {
      whatsapp: { type: Number, default: 0 },
      phone: { type: Number, default: 0 },
      email: { type: Number, default: 0 },
      brochure: { type: Number, default: 0 },
      modalOpen: { type: Number, default: 0 },
      formStart: { type: Number, default: 0 },
      search: { type: Number, default: 0 },
    },
    convertedLeadIds: [{ type: Schema.Types.ObjectId, ref: 'Lead' }],
  },
  { timestamps: true }
);

const VisitorSession: Model<IVisitorSession> =
  mongoose.models.VisitorSession ||
  mongoose.model<IVisitorSession>('VisitorSession', VisitorSessionSchema);

export default VisitorSession;
