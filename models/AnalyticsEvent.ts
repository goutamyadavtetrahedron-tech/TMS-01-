import mongoose, { Schema, Document, Model } from 'mongoose';

export type AnalyticsEventType =
  | 'page_view'
  | 'page_engagement'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'cta_click'
  | 'modal_open'
  | 'form_start'
  | 'form_submit'
  | 'form_error'
  | 'brochure_download'
  | 'search'
  | 'social_click';

export interface IAnalyticsEvent extends Document {
  visitorId: string;
  sessionId: string;
  eventType: AnalyticsEventType;
  path: string;
  title?: string;
  label?: string;
  metadata?: Record<string, any>;
  utmSource?: string;
  deviceType?: string;
  country?: string;
  createdAt: Date;
}

const AnalyticsEventSchema = new Schema<IAnalyticsEvent>({
  visitorId: { type: String, required: true, index: true },
  sessionId: { type: String, required: true, index: true },
  eventType: {
    type: String,
    enum: [
      'page_view',
      'page_engagement',
      'whatsapp_click',
      'phone_click',
      'email_click',
      'cta_click',
      'modal_open',
      'form_start',
      'form_submit',
      'form_error',
      'brochure_download',
      'search',
      'social_click',
    ],
    required: true,
    index: true,
  },
  path: { type: String, required: true, index: true },
  title: { type: String, default: '' },
  label: { type: String, default: '' },
  metadata: { type: Schema.Types.Mixed, default: {} },
  utmSource: { type: String, default: '' },
  deviceType: { type: String, default: 'unknown' },
  country: { type: String, default: '' },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 15552000, // 180 days TTL
  },
});

AnalyticsEventSchema.index({ createdAt: -1, eventType: 1 });

const AnalyticsEvent: Model<IAnalyticsEvent> =
  mongoose.models.AnalyticsEvent ||
  mongoose.model<IAnalyticsEvent>('AnalyticsEvent', AnalyticsEventSchema);

export default AnalyticsEvent;
