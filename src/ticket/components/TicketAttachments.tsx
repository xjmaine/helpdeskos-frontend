import { useRef, useState } from 'react';
import { Paperclip, Download, Upload, Loader } from 'lucide-react';
import { formatFileSize } from '@/global/utils/formatUtils';
import { toast } from '@/global/components/Toast';
import { uploadAttachment } from '../api/ticketApi';
import type { TicketAttachment } from '@/global/types';

interface Props {
  ticketId:    string;
  attachments: TicketAttachment[];
  onUploaded:  (attachment: TicketAttachment) => void;
}

const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function TicketAttachments({ ticketId, attachments, onUploaded }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Unsupported file type.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File must be under 10MB.');
      return;
    }
    if (attachments.length >= 5) {
      toast.error('Maximum of 5 attachments per ticket.');
      return;
    }

    setUploading(true);
    try {
      const attachment = await uploadAttachment(ticketId, file);
      onUploaded(attachment);
      toast.success('Attachment uploaded.');
    } catch {
      toast.error('Failed to upload attachment.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      {attachments.length > 0 && (
        <ul className="space-y-2">
          {attachments.map(att => (
            <li key={att.id}
                className="flex items-center gap-3 px-3 py-2.5 bg-gray-50
                           rounded-lg border border-gray-100">
              <Paperclip size={14} className="text-gray-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 truncate">{att.fileName}</p>
                <p className="text-xs text-gray-400">
                  {formatFileSize(att.fileSize)}
                </p>
              </div>
              <a
                href={att.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600
                           hover:bg-brand-50 transition-colors shrink-0"
              >
                <Download size={14} />
              </a>
            </li>
          ))}
        </ul>
      )}

      {attachments.length < 5 && (
        <>
          <button
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 text-sm text-brand-600
                       hover:text-brand-700 font-medium disabled:opacity-50"
          >
            {uploading
              ? <Loader size={14} className="animate-spin" />
              : <Upload size={14} />}
            {uploading ? 'Uploading...' : 'Attach a file'}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
            className="hidden"
            onChange={handleFile}
          />
        </>
      )}
    </div>
  );
}