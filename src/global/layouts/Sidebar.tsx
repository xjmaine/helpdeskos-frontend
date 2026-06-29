import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Ticket, Users, Bell,
  Settings, LogOut, ChevronRight, ShieldAlert, BookOpen, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { clearAccessToken } from '../utils/tokenUtils';
import { logout } from '../../auth/api/authApi';
import { ROUTES } from '../constants/routes';
import { MANAGEMENT_ROLES, IT_STAFF_ROLES } from '../constants/roles';
import { getInitials } from '../utils/formatUtils';

interface NavItemProps {
  to: string;
  icon: LucideIcon;
  label: string;
  end?: boolean;
}

function NavItem({ to, icon: Icon, label, end = false }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `
        flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
        transition-all duration-150
        ${isActive
          ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
      `}
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );
}

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { user, clearUser } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout().catch(() => {});
    clearAccessToken();
    clearUser();
    navigate(ROUTES.LOGIN);
  };

  const isStaff = user?.role === 'STAFF';
  const isManager = MANAGEMENT_ROLES.includes(user?.role ?? 'STAFF');

  return (
    <aside className="flex flex-col w-64 min-h-screen bg-white border-r
                      border-gray-100 px-4 py-6 shrink-0">
      <div className="flex items-center justify-between mb-8 px-1">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center
                          justify-center shrink-0">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="text-lg font-bold text-gray-900">HelpdeskOS</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600
                       hover:bg-gray-100 transition-colors"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase
                      tracking-wider px-3 mb-2">
          Main
        </p>

        <NavItem
          to={ROUTES.DASHBOARD}
          icon={LayoutDashboard}
          label="Dashboard"
          end
        />

        {isStaff && (
          <NavItem to={ROUTES.SUBMIT_TICKET} icon={Ticket} label="New Ticket" />
        )}

        <NavItem
          to={isStaff ? ROUTES.MY_TICKETS : ROUTES.ASSIGNED_TICKETS}
          icon={Ticket}
          label={isStaff ? 'My Tickets' : 'Assigned Tickets'}
        />

        {isManager && (
          <NavItem to={ROUTES.ALL_TICKETS} icon={BookOpen} label="All Tickets" />
        )}

        {isManager && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase
                          tracking-wider px-3 mt-4 mb-2">
              Management
            </p>
            <NavItem to={ROUTES.USER_MANAGEMENT} icon={Users} label="Users" />
            <NavItem
              to={ROUTES.ASSIGNMENT_RULES}
              icon={Settings}
              label="Assignment Rules"
            />
            <NavItem
              to={ROUTES.ESCALATIONS}
              icon={ShieldAlert}
              label="Escalations"
            />
          </>
        )}

        <p className="text-xs font-semibold text-gray-400 uppercase
                      tracking-wider px-3 mt-4 mb-2">
          Account
        </p>
        <NavItem to={ROUTES.NOTIFICATIONS} icon={Bell} label="Notifications" />
        <NavItem to={ROUTES.PROFILE} icon={Settings} label="Profile" />
      </nav>

      <div className="border-t border-gray-100 pt-4 mt-4">
        <div
          className="flex items-center gap-3 px-3 py-2 rounded-xl
                     hover:bg-gray-50 cursor-pointer transition-colors"
          onClick={() => navigate(ROUTES.PROFILE)}
        >
          <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center
                          justify-center text-brand-700 font-semibold text-xs shrink-0
                          overflow-hidden">
            {user?.avatarUrl
              ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
              : getInitials(user?.fullName ?? '')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.fullName}
            </p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
          <ChevronRight size={14} className="text-gray-400 shrink-0" />
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 mt-1 rounded-xl
                     text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}