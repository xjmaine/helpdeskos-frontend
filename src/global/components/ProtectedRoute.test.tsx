import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuthStore } from '../store/authStore';
import { describe, it, expect, beforeEach } from 'vitest';
import type { Role } from '../types';

function TestPage() {
  return <div data-testid="outlet">Protected Content</div>;
}

function renderProtected(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route index element={<TestPage />} />
        </Route>
        <Route path="/login" element={<div data-testid="login-page">Login</div>} />
        <Route path="/dashboard" element={<div data-testid="dashboard-page">Dashboard</div>} />
      </Routes>
    </MemoryRouter>
  );
}

function renderProtectedWithRoles(allowedRoles: Role[], initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route element={<ProtectedRoute allowedRoles={allowedRoles} />}>
          <Route index element={<TestPage />} />
        </Route>
        <Route path="/login" element={<div data-testid="login-page">Login</div>} />
        <Route path="/dashboard" element={<div data-testid="dashboard-page">Dashboard</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isInitializing: false,
    });
  });

  it('shows spinner while initializing', () => {
    useAuthStore.setState({ isInitializing: true });
    renderProtected();
    expect(document.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('redirects to login when not authenticated', () => {
    renderProtected();
    expect(screen.getByTestId('login-page')).toBeInTheDocument();
  });

  it('renders outlet when authenticated', () => {
    useAuthStore.setState({
      user: {
        id: '1', fullName: 'Test User', email: 'test@test.com',
        role: 'STAFF', status: 'ACTIVE', department: null,
        avatarUrl: null, profileCompletion: 100,
      } as any,
      isAuthenticated: true,
      isInitializing: false,
    });
    renderProtected();
    expect(screen.getByTestId('outlet')).toBeInTheDocument();
  });

  it('renders outlet when user has allowed role', () => {
    useAuthStore.setState({
      user: {
        id: '1', fullName: 'Admin', email: 'admin@test.com',
        role: 'IT_MANAGER' as Role, status: 'ACTIVE', department: null,
        avatarUrl: null, profileCompletion: 100,
      } as any,
      isAuthenticated: true,
      isInitializing: false,
    });
    renderProtectedWithRoles(['IT_MANAGER', 'SUPER_ADMIN']);
    expect(screen.getByTestId('outlet')).toBeInTheDocument();
  });

  it('redirects to dashboard when user lacks required role', () => {
    useAuthStore.setState({
      user: {
        id: '1', fullName: 'Staff', email: 'staff@test.com',
        role: 'STAFF', status: 'ACTIVE', department: null,
        avatarUrl: null, profileCompletion: 100,
      } as any,
      isAuthenticated: true,
      isInitializing: false,
    });
    renderProtectedWithRoles(['IT_MANAGER', 'SUPER_ADMIN']);
    expect(screen.getByTestId('dashboard-page')).toBeInTheDocument();
  });
});
