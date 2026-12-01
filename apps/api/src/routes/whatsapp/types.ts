import type { AttachmentStorage, S3AttachmentStorage } from '@moonwitness/orm-storage';
import type { createVideoPoster } from '../../whatsapp/media-thumbnail.js';
import type { AttachmentScanner } from '../../whatsapp/clamav-scanner.js';

/** Plugin options supplied by app.ts. */
export type WhatsappRoutesOptions = {
  attachmentStorage: AttachmentStorage;
  attachmentScanner?: AttachmentScanner | null;
  createVideoPoster?: typeof createVideoPoster;
  fetchContactAvatar?: typeof fetch;
};

export type Params = { id: string };

/** Storage backends that can hand out presigned upload URLs instead of proxying bytes. */
export type DirectUploadStorage = AttachmentStorage &
  Pick<S3AttachmentStorage, 'createPresignedUpload' | 'head'>;

export type OutgoingUpload = {
  fields: Record<string, string>;
  mediaKey: string | null;
  mediaMime: string;
  mediaFileName: string | null;
  mediaDigest: string;
  mediaSizeBytes: number | null;
};

export type WhatsappAction = 'create' | 'write';

export type WhatsappModel =
  | 'whatsapp.account'
  | 'whatsapp.conversation'
  | 'whatsapp.internal_note'
  | 'whatsapp.label'
  | 'whatsapp.message'
  | 'whatsapp.status'
  | 'whatsapp.group.creation';

export type WhatsAppReaction = {
  emoji: string;
  sender_jid: string | null;
  sender_display_name?: string | null;
  is_from_me: boolean;
  timestamp?: string | null;
};

export interface GoWADeviceStatus {
  is_connected?: boolean;
  is_logged_in?: boolean;
  jid?: string;
}
