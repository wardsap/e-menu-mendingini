// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

// Lazy loading: komponen hanya dimuat saat dibutuhkan
const CustomerView = () => import('../views/CustomerView.vue');
const LoginView = () => import('../views/LoginView.vue');
const CashierDashboardView = () => import('../views/CashierDashboardView.vue');
const ManagerDashboardView = () => import('../views/ManagerDashboardView.vue');
const CheckoutView = () => import('../views/CheckoutView.vue'); // <-- Pastikan ini ada
const PaymentView = () => import('../views/PaymentView.vue');

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: CustomerView, // <-- Pastikan ini menunjuk ke CustomerView
      meta: { requiresAuth: false }
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: CheckoutView, // <-- Pastikan route ini ada
      meta: { requiresAuth: false }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresAuth: false }
    },
    {
      path: '/cashier',
      name: 'cashier',
      component: CashierDashboardView,
      meta: { requiresAuth: true, role: 'cashier' }
    },
    {
      path: '/manager',
      name: 'manager',
      component: ManagerDashboardView,
      meta: { requiresAuth: true, role: 'manager' }
    },
    {
    path: '/payment/:orderId', // Route dengan parameter
    name: 'payment',
    component: PaymentView,
    meta: { requiresAuth: true, role: 'cashier' } // Hanya kasir/manager yang bisa akses
  },
  ]
});

// ... (sisanya tidak perlu diubah)
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  authStore.initializeAuth();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login' });
  } else if (to.meta.role && authStore.user?.role !== to.meta.role && authStore.user?.role !== 'manager') {
    next({ name: 'home' });
  } else {
    next();
  }
});

export default router;