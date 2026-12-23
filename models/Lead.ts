import mongoose, { Schema, Document, Model } from 'mongoose';

export type LeadType = 'contact' | 'apply' | 'brochure' | 'newsletter';
export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Lost';
export type LeadPriority = 'low' | 'medium' | 'high';

export interface ILeadNote {
  text: string;
  author: string;
  createdAt: Date;
}

export interface ILeadStatusHistory {
  status: LeadStatus;
  changedAt: Date;
  note?: string;
}

export interface IPageJourneyItem {
  path: string;
  title?: string;
  enteredAt?: Date;
  durationSec?: number;
  scrollDepthPct?: number;
}

export interface ILead extends Document {
  leadType: LeadType;
  status: LeadStatus;
  priority: LeadPriority;

  name?: string;
  email: string;
  mobile?: string;
  mobileNormalized?: string;
  company?: string;
  designation?: string;
  requirements?: string;
  role?: string;
  linkedin?: string;
  coverLetter?: string;
  brochureName?: string;
  formSource?: string;
  serviceInterest?: string;

  visitorId?: string;
  sessionId?: string;
  pageUrl?: string;
  pagePath?: string;
  pageTitle?: string;
  referrer?: string;
  landingPage?: string;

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
    reducedMotion?: boolean;
    cookiesEnabled?: boolean;
    doNotTrack?: string;
    language?: string;
    languages?: string[];
    timezone?: string;
    timezoneOffsetMin?: number;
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
    ipMasked?: string;
    ipHash?: string;
    country?: string;
    region?: string;
    city?: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
    ipTimezone?: string;
    asn?: string;
    isp?: string;
    org?: string;
  };

  engagementSnapshot?: {
    pagesVisitedCount?: number;
    totalTimeOnSiteSec?: number;
    currentPageTimeSec?: number;
    maxScrollDepthPct?: number;
    pageJourney?: IPageJourneyItem[];
  };

  isRepeatLead: boolean;
  previousLeadCount: number;
  emailSent: boolean;
  emailError?: string;
  notes: ILeadNote[];
  statusHistory: ILeadStatusHistory[];
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    leadType: {
      type: String,
      enum: ['contact', 'apply', 'brochure', 'newsletter'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'],
      default: 'New',
      index: true,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    name: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, required: true, index: true },
    mobile: { type: String, trim: true, default: '' },
    mobileNormalized: { type: String, trim: true, index: true, default: '' },
    company: { type: String, trim: true, default: '' },
    designation: { type: String, trim: true, default: '' },
    requirements: { type: String, trim: true, default: '' },
    role: { type: String, trim: true, default: '' },
    linkedin: { type: String, trim: true, default: '' },
    coverLetter: { type: String, trim: true, default: '' },
    brochureName: { type: String, trim: true, default: '' },
    formSource: { type: String, trim: true, default: '' },
    serviceInterest: { type: String, trim: true, default: '' },

    visitorId: { type: String, trim: true, index: true, default: '' },
    sessionId: { type: String, trim: true, index: true, default: '' },
    pageUrl: { type: String, trim: true, default: '' },
    pagePath: { type: String, trim: true, index: true, default: '' },
    pageTitle: { type: String, trim: true, default: '' },
    referrer: { type: String, trim: true, default: '' },
    landingPage: { type: String, trim: true, default: '' },

    utm: {
      source: { type: String, trim: true, default: '' },
      medium: { type: String, trim: true, default: '' },
      campaign: { type: String, trim: true, default: '' },
      term: { type: String, trim: true, default: '' },
      content: { type: String, trim: true, default: '' },
      gclid: { type: String, trim: true, default: '' },
      fbclid: { type: String, trim: true, default: '' },
    },

    device: {
      type: { type: String, trim: true, default: 'unknown' },
      browser: { type: String, trim: true, default: 'Unknown' },
      browserVersion: { type: String, trim: true, default: '' },
      os: { type: String, trim: true, default: 'Unknown' },
      osVersion: { type: String, trim: true, default: '' },
      architecture: { type: String, trim: true, default: '' },
      model: { type: String, trim: true, default: '' },
      platform: { type: String, trim: true, default: '' },
      screenWidth: { type: Number },
      screenHeight: { type: Number },
      physicalScreenWidth: { type: Number },
      physicalScreenHeight: { type: Number },
      pixelRatio: { type: Number },
      colorDepth: { type: Number },
      cpuCores: { type: Number },
      deviceMemoryGb: { type: Number },
      maxTouchPoints: { type: Number },
      colorScheme: { type: String, trim: true, default: '' },
      reducedMotion: { type: Boolean },
      cookiesEnabled: { type: Boolean },
      doNotTrack: { type: String, trim: true, default: '' },
      language: { type: String, trim: true, default: '' },
      languages: [{ type: String, trim: true }],
      timezone: { type: String, trim: true, default: '' },
      timezoneOffsetMin: { type: Number },
    },

    network: {
      type: { type: String, trim: true, default: '' },
      effectiveType: { type: String, trim: true, default: '' },
      downlinkMbps: { type: Number },
      rttMs: { type: Number },
      saveData: { type: Boolean },
    },

    geo: {
      ip: { type: String, trim: true, default: '' },
      ipMasked: { type: String, trim: true, default: '' },
      ipHash: { type: String, trim: true, default: '' },
      country: { type: String, trim: true, default: '' },
      region: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
      postalCode: { type: String, trim: true, default: '' },
      latitude: { type: Number },
      longitude: { type: Number },
      ipTimezone: { type: String, trim: true, default: '' },
      asn: { type: String, trim: true, default: '' },
      isp: { type: String, trim: true, default: '' },
      org: { type: String, trim: true, default: '' },
    },

    engagementSnapshot: {
      pagesVisitedCount: { type: Number, default: 0 },
      totalTimeOnSiteSec: { type: Number, default: 0 },
      currentPageTimeSec: { type: Number, default: 0 },
      maxScrollDepthPct: { type: Number, default: 0 },
      pageJourney: [
        {
          path: { type: String },
          title: { type: String },
          enteredAt: { type: Date },
          durationSec: { type: Number, default: 0 },
          scrollDepthPct: { type: Number, default: 0 },
        },
      ],
    },

    isRepeatLead: { type: Boolean, default: false },
    previousLeadCount: { type: Number, default: 0 },
    emailSent: { type: Boolean, default: false },
    emailError: { type: String, default: '' },

    notes: [
      {
        text: { type: String, required: true },
        author: { type: String, default: 'Admin' },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    statusHistory: [
      {
        status: {
          type: String,
          enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'],
          required: true,
        },
        changedAt: { type: Date, default: Date.now },
        note: { type: String, default: '' },
      },
    ],
  },
  { timestamps: true }
);

LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ leadType: 1, status: 1, createdAt: -1 });

const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export default Lead;
