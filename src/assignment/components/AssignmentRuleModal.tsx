import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '@/global/components/Modal';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import {
  TICKET_CATEGORY_LABELS, TICKET_PRIORITY_LABELS,
} from '@/global/constants/ticketEnums';
import { listUsers } from '@/user/api/userApi';
import { createAssignmentRule, updateAssignmentRule } from '../api/assignmentApi';
import type { AssignmentRule, TicketCategory, TicketPriority, UserSummary } from '@/global/types';

interface Props {
  open:    boolean;
  onClose: () => void;
  onDone:  () => void;
  editing?: AssignmentRule | null;
}

const schema = z.object({
  category:          z.string().min(1, 'Select a category.'),
  priorityThreshold: z.string().min(1, 'Select a priority threshold.'),
  assignToUserId:    z.string().min(1, 'Select an IT expert.'),
});

type FormValues = z.infer<typeof schema>;

export function AssignmentRuleModal({ open, onClose, onDone, editing }: Props) {
  const [experts, setExperts] = useState<UserSummary[]>([]);

  const { register, handleSubmit, reset,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!open) return;
    listUsers({ role: 'IT_EXPERT', size: 100 })
      .then(data => setExperts(data.content))
      .catch(() => toast.error('Failed to load IT experts.'));

    reset(editing ? {
      category:          editing.category,
      priorityThreshold: editing.priorityThreshold,
      assignToUserId:    editing.assignTo.id,
    } : {
      category: '', priorityThreshold: '', assignToUserId: '',
    });
  }, [open, editing, reset]);

  const onSubmit = async (values: FormValues) => {
    try {
      if (editing) {
        await updateAssignmentRule(editing.id, {
          assignToUserId:    values.assignToUserId,
          priorityThreshold: values.priorityThreshold as TicketPriority,
        });
        toast.success('Rule updated.');
      } else {
        await createAssignmentRule({
          category:          values.category as TicketCategory,
          priorityThreshold: values.priorityThreshold as TicketPriority,
          assignToUserId:    values.assignToUserId,
        });
        toast.success('Rule created.');
      }
      onDone();
      onClose();
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Failed to save rule.';
      toast.error(message);
    }
  };

  return (
    <Modal open={open} onClose={onClose}
           title={editing ? 'Edit Assignment Rule' : 'New Assignment Rule'} size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select
          label="Category"
          options={Object.entries(TICKET_CATEGORY_LABELS).map(([value, label]) => ({ value, label }))}
          placeholder="Select category"
          required
          disabled={!!editing}
          error={errors.category?.message}
          {...register('category')}
        />
        <Select
          label="Minimum priority"
          options={Object.entries(TICKET_PRIORITY_LABELS).map(([value, label]) => ({ value, label }))}
          placeholder="Select priority threshold"
          required
          error={errors.priorityThreshold?.message}
          {...register('priorityThreshold')}
        />
        <Select
          label="Assign to"
          options={experts.map(e => ({ value: e.id, label: e.fullName }))}
          placeholder="Select IT expert"
          required
          error={errors.assignToUserId?.message}
          {...register('assignToUserId')}
        />
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" fullWidth loading={isSubmitting}>
            {editing ? 'Save changes' : 'Create rule'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}