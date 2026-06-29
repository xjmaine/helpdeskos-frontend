import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, DoorOpen } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { createTicket } from '../api/ticketApi';
import { buildTicketDetailRoute } from '@/global/constants/routes';
import {
  TICKET_CATEGORY_LABELS, TICKET_PRIORITY_LABELS,
} from '@/global/constants/ticketEnums';
import type { TicketCategory, TicketPriority } from '@/global/types';

const schema = z.object({
  title:       z.string().min(5, 'Title must be at least 5 characters.').max(255),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  category:    z.string().min(1, 'Select a category.'),
  priority:    z.string().min(1, 'Select a priority.'),
  location:    z.string().max(100).optional(),
  room:        z.string().max(50).optional(),
});

type FormValues = z.infer<typeof schema>;

export function SubmitTicketPage() {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const ticket = await createTicket({
        title:       values.title.trim(),
        description: values.description.trim(),
        category:    values.category as TicketCategory,
        priority:    values.priority as TicketPriority,
        location:    values.location?.trim() || undefined,
        room:        values.room?.trim() || undefined,
      });
      toast.success(`Ticket ${ticket.referenceNumber} submitted successfully.`);
      navigate(buildTicketDetailRoute(ticket.id));
    } catch {
      toast.error('Failed to submit ticket. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Submit a Ticket</h1>
        <p className="text-sm text-gray-500 mt-1">
          Describe your issue and we'll get it to the right person
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Title"
            placeholder="Cannot connect to the internet"
            required
            error={errors.title?.message}
            {...register('title')}
          />

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              placeholder="Describe the issue in detail..."
              className={`w-full rounded-lg border px-3 py-2.5 text-sm
                         placeholder:text-gray-400 focus:outline-none focus:ring-2
                         focus:ring-brand-500 focus:border-brand-500 resize-none
                         ${errors.description ? 'border-red-400' : 'border-gray-300'}`}
              {...register('description')}
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Category"
              options={Object.entries(TICKET_CATEGORY_LABELS).map(([value, label]) => ({ value, label }))}
              placeholder="Select category"
              required
              error={errors.category?.message}
              {...register('category')}
            />
            <Select
              label="Priority"
              options={Object.entries(TICKET_PRIORITY_LABELS).map(([value, label]) => ({ value, label }))}
              placeholder="Select priority"
              required
              error={errors.priority?.message}
              {...register('priority')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Location"
              placeholder="Accra Metro"
              leftIcon={MapPin}
              error={errors.location?.message}
              {...register('location')}
            />
            <Input
              label="Room"
              placeholder="Room 4"
              leftIcon={DoorOpen}
              error={errors.room?.message}
              {...register('room')}
            />
          </div>

          <Button type="submit" fullWidth loading={isSubmitting} className="mt-2">
            Submit ticket
          </Button>
        </form>
      </div>
    </div>
  );
}