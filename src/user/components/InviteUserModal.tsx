import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail } from 'lucide-react';
import { Modal } from '@/global/components/Modal';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { inviteUser } from '../api/userApi';
import type { Role, Department } from '@/global/types';

interface Props {
  open:    boolean;
  onClose: () => void;
  onDone:  () => void;
}

const ROLES: { value: Role; label: string }[] = [
  { value: 'STAFF',      label: 'Staff' },
  { value: 'IT_EXPERT',  label: 'IT Expert' },
  { value: 'IT_MANAGER', label: 'IT Manager' },
];

const DEPARTMENTS: { value: Department; label: string }[] = [
  { value: 'IT',             label: 'IT' },
  { value: 'FINANCE',        label: 'Finance' },
  { value: 'HR',             label: 'HR' },
  { value: 'OPERATIONS',     label: 'Operations' },
  { value: 'ADMINISTRATION', label: 'Administration' },
  { value: 'PROCUREMENT',    label: 'Procurement' },
  { value: 'LEGAL',          label: 'Legal' },
  { value: 'OTHER',          label: 'Other' },
];

const schema = z.object({
  email:      z.string().email('Enter a valid email.'),
  role:       z.string().min(1, 'Select a role.'),
  department: z.string().min(1, 'Select a department.'),
});

type FormValues = z.infer<typeof schema>;

export function InviteUserModal({ open, onClose, onDone }: Props) {
  const { register, handleSubmit, reset,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      await inviteUser({
        email:      values.email.toLowerCase().trim(),
        role:       values.role as Role,
        department: values.department as Department,
      });
      toast.success('Invitation sent successfully.');
      reset();
      onDone();
      onClose();
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Failed to send invitation.';
      toast.error(message);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Invite User" size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="colleague@example.com"
          leftIcon={Mail}
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <Select
          label="Role"
          options={ROLES}
          placeholder="Select role"
          required
          error={errors.role?.message}
          {...register('role')}
        />
        <Select
          label="Department"
          options={DEPARTMENTS}
          placeholder="Select department"
          required
          error={errors.department?.message}
          {...register('department')}
        />
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" fullWidth loading={isSubmitting}>
            Send invitation
          </Button>
        </div>
      </form>
    </Modal>
  );
}