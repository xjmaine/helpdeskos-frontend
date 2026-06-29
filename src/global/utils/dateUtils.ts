import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatDate = (date: string | null | undefined): string =>
  date ? dayjs(date).format('MMM D, YYYY') : '—';

export const formatDateTime = (date: string | null | undefined): string =>
  date ? dayjs(date).format('MMM D, YYYY · h:mm A') : '—';

export const formatRelative = (date: string | null | undefined): string =>
  date ? dayjs(date).fromNow() : '—';