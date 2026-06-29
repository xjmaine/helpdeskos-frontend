import { useState } from 'react';
import { Lock, Send } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { getInitials } from '@/global/utils/formatUtils';
import { formatRelative } from '@/global/utils/dateUtils';
import { toast } from '@/global/components/Toast';
import { addComment } from '../api/ticketApi';
import { IT_STAFF_ROLES } from '@/global/constants/roles';
import { useAuthStore } from '@/global/store/authStore';
import type { TicketComment } from '@/global/types';

interface Props {
  ticketId: string;
  comments: TicketComment[];
  onAdded:  (comment: TicketComment) => void;
}

export function TicketCommentThread({ ticketId, comments, onAdded }: Props) {
  const user = useAuthStore(s => s.user);
  const [content, setContent]   = useState('');
  const [internal, setInternal] = useState(false);
  const [posting, setPosting]   = useState(false);

  const isItStaff = user ? IT_STAFF_ROLES.includes(user.role) : false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setPosting(true);
    try {
      const comment = await addComment(ticketId, {
        content: content.trim(),
        internal,
      });
      onAdded(comment);
      setContent('');
      setInternal(false);
    } catch {
      toast.error('Failed to post comment.');
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Thread */}
      <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6">
            No comments yet.
          </p>
        ) : comments.map(comment => (
          <div key={comment.id} className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center
                            justify-center text-brand-700 text-xs font-bold
                            overflow-hidden shrink-0">
              {comment.author.avatarUrl
                ? <img src={comment.author.avatarUrl} alt=""
                       className="w-full h-full object-cover" />
                : getInitials(comment.author.fullName)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-900">
                  {comment.author.fullName}
                </span>
                {comment.internal && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5
                                   rounded-full bg-amber-100 text-amber-700
                                   text-[10px] font-semibold">
                    <Lock size={9} />
                    Internal
                  </span>
                )}
                <span className="text-xs text-gray-400">
                  {formatRelative(comment.createdAt)}
                </span>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {comment.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Composer */}
      <form onSubmit={handleSubmit} className="border-t border-gray-100 pt-4">
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Add a comment..."
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5
                     text-sm placeholder:text-gray-400 focus:outline-none
                     focus:ring-2 focus:ring-brand-500 focus:border-brand-500
                     resize-none"
        />
        <div className="flex items-center justify-between mt-3">
          {isItStaff ? (
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={internal}
                onChange={e => setInternal(e.target.checked)}
                className="rounded border-gray-300 text-brand-600
                           focus:ring-brand-500"
              />
              Internal note (IT staff only)
            </label>
          ) : <span />}

          <Button type="submit" size="sm" loading={posting} disabled={!content.trim()}>
            <Send size={14} />
            Post
          </Button>
        </div>
      </form>
    </div>
  );
}