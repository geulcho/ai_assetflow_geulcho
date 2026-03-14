import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from './components/layout/app-layout';
import { ProtectedRoute } from '../components/protected-route';
import { Dashboard } from './pages/dashboard';
import { Assets } from './pages/assets';
import { AssetDetail } from './pages/asset-detail';
import { AssetForm } from './pages/asset-form';
import { Tickets } from './pages/tickets';
import { TicketDetail } from './pages/ticket-detail';
import { TicketForm } from './pages/ticket-form';
import { Members } from './pages/members';
import { Settings } from './pages/settings';
import { Login } from './pages/login';
import { Signup } from './pages/signup';

export const router = createBrowserRouter([
  { path: '/login', Component: Login },
  { path: '/signup', Component: Signup },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, Component: Dashboard },
          { path: 'dashboard', Component: Dashboard },
          {
            path: 'assets',
            children: [
              { index: true, Component: Assets },
              { path: 'new', Component: AssetForm },
              { path: ':id', Component: AssetDetail },
              { path: ':id/edit', Component: AssetForm },
            ],
          },
          {
            path: 'tickets',
            children: [
              { index: true, Component: Tickets },
              { path: 'new', Component: TicketForm },
              { path: ':id', Component: TicketDetail },
            ],
          },
          { path: 'members', Component: Members },
          { path: 'settings', Component: Settings },
        ],
      },
    ],
  },
]);
