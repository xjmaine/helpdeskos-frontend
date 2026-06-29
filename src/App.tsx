import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '@/global/constants/routes';
import { MANAGEMENT_ROLES, IT_STAFF_ROLES } from '@/global/constants/roles';
import { ProtectedRoute } from '@/global/components/ProtectedRoute';
import { AuthLayout } from '@/global/layouts/AuthLayout';
import { DashboardLayout } from '@/global/layouts/DashboardLayout';
import { useAuthStore } from '@/global/store/authStore';
import { useAuth } from '@/global/hooks/useAuth';
import { lazyImport } from '@/global/utils/lazyImport';
import { Spinner } from '@/global/components/Spinner';

const LandingPage = lazyImport(() => import('@/landing/pages/LandingPage'), 'LandingPage');
const LoginPage = lazyImport(() => import('@/auth/pages/LoginPage'), 'LoginPage');
const RegisterPage = lazyImport(() => import('@/auth/pages/RegisterPage'), 'RegisterPage');
const VerifyEmailPage = lazyImport(() => import('@/auth/pages/VerifyEmailPage'), 'VerifyEmailPage');
const ForgotPasswordPage = lazyImport(() => import('@/auth/pages/ForgotPasswordPage'), 'ForgotPasswordPage');
const ResetPasswordPage = lazyImport(() => import('@/auth/pages/ResetPasswordPage'), 'ResetPasswordPage');
const AcceptInvitationPage = lazyImport(() => import('@/auth/pages/AcceptInvitationPage'), 'AcceptInvitationPage');
const StaffDashboardPage = lazyImport(() => import('@/dashboard/pages/StaffDashboardPage'), 'StaffDashboardPage');
const ExpertDashboardPage = lazyImport(() => import('@/dashboard/pages/ExpertDashboardPage'), 'ExpertDashboardPage');
const ManagerDashboardPage = lazyImport(() => import('@/dashboard/pages/ManagerDashboardPage'), 'ManagerDashboardPage');
const SubmitTicketPage = lazyImport(() => import('@/ticket/pages/SubmitTicketPage'), 'SubmitTicketPage');
const MyTicketsPage = lazyImport(() => import('@/ticket/pages/MyTicketsPage'), 'MyTicketsPage');
const AssignedTicketsPage = lazyImport(() => import('@/ticket/pages/AssignedTicketsPage'), 'AssignedTicketsPage');
const AllTicketsPage = lazyImport(() => import('@/ticket/pages/AllTicketsPage'), 'AllTicketsPage');
const TicketDetailPage = lazyImport(() => import('@/ticket/pages/TicketDetailPage'), 'TicketDetailPage');
const ProfilePage = lazyImport(() => import('@/user/pages/ProfilePage'), 'ProfilePage');
const EditProfilePage = lazyImport(() => import('@/user/pages/EditProfilePage'), 'EditProfilePage');
const ChangePasswordPage = lazyImport(() => import('@/user/pages/ChangePasswordPage'), 'ChangePasswordPage');
const SessionsPage = lazyImport(() => import('@/user/pages/SessionsPage'), 'SessionsPage');
const UserManagementPage = lazyImport(() => import('@/user/pages/UserManagementPage'), 'UserManagementPage');
const NotificationHistoryPage = lazyImport(() => import('@/notification/pages/NotificationHistoryPage'), 'NotificationHistoryPage');
const NotificationPreferencesPage = lazyImport(() => import('@/notification/pages/NotificationPreferencesPage'), 'NotificationPreferencesPage');
const AssignmentRulesPage = lazyImport(() => import('@/assignment/pages/AssignmentRulesPage'), 'AssignmentRulesPage');
const EscalationsPage = lazyImport(() => import('@/escalation/pages/EscalationsPage'), 'EscalationsPage');

function DashboardRedirect() {
  const user = useAuthStore((s) => s.user);
  if (!user) return null;
  if (MANAGEMENT_ROLES.includes(user.role)) {
    return <Navigate to="/dashboard/manager" replace />;
  }
  if (IT_STAFF_ROLES.includes(user.role)) {
    return <Navigate to="/dashboard/expert" replace />;
  }
  return <Navigate to="/dashboard/staff" replace />;
}

export default function App() {
  useAuth();
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Spinner size="xl" /></div>}>
    <Routes>
      <Route path={ROUTES.LANDING} element={<LandingPage />} />

      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
        <Route path={ROUTES.ACCEPT_INVITATION} element={<AcceptInvitationPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>

          <Route path={ROUTES.DASHBOARD} element={<DashboardRedirect />} />
          <Route path="/dashboard/staff" element={<StaffDashboardPage />} />
          <Route
            path="/dashboard/expert"
            element={<ProtectedRoute allowedRoles={IT_STAFF_ROLES} />}
          >
            <Route index element={<ExpertDashboardPage />} />
          </Route>
          <Route
            path="/dashboard/manager"
            element={<ProtectedRoute allowedRoles={MANAGEMENT_ROLES} />}
          >
            <Route index element={<ManagerDashboardPage />} />
          </Route>

          <Route path={ROUTES.SUBMIT_TICKET} element={<SubmitTicketPage />} />
          <Route path={ROUTES.MY_TICKETS} element={<MyTicketsPage />} />
          <Route
            path={ROUTES.ASSIGNED_TICKETS}
            element={<ProtectedRoute allowedRoles={IT_STAFF_ROLES} />}
          >
            <Route index element={<AssignedTicketsPage />} />
          </Route>
          <Route
            path={ROUTES.ALL_TICKETS}
            element={<ProtectedRoute allowedRoles={MANAGEMENT_ROLES} />}
          >
            <Route index element={<AllTicketsPage />} />
          </Route>
          <Route path={ROUTES.TICKET_DETAIL} element={<TicketDetailPage />} />

          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.EDIT_PROFILE} element={<EditProfilePage />} />
          <Route path={ROUTES.CHANGE_PASSWORD} element={<ChangePasswordPage />} />
          <Route path={ROUTES.SESSIONS} element={<SessionsPage />} />
          <Route
            path={ROUTES.USER_MANAGEMENT}
            element={<ProtectedRoute allowedRoles={MANAGEMENT_ROLES} />}
          >
            <Route index element={<UserManagementPage />} />
          </Route>

          <Route path={ROUTES.NOTIFICATIONS} element={<NotificationHistoryPage />} />
          <Route
            path={ROUTES.NOTIFICATION_PREFERENCES}
            element={<NotificationPreferencesPage />}
          />

          <Route
            path={ROUTES.ASSIGNMENT_RULES}
            element={<ProtectedRoute allowedRoles={MANAGEMENT_ROLES} />}
          >
            <Route index element={<AssignmentRulesPage />} />
          </Route>
          <Route
            path={ROUTES.ESCALATIONS}
            element={<ProtectedRoute allowedRoles={MANAGEMENT_ROLES} />}
          >
            <Route index element={<EscalationsPage />} />
          </Route>

        </Route>
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.LANDING} replace />} />
    </Routes>
    </Suspense>
  );
}