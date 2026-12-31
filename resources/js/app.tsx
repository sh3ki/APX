import { createInertiaApp } from '@inertiajs/react';
import AuthLayout from '@/layouts/auth-layout';
import AdminLayout from '@/components/layout/AdminLayout';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

const appName = import.meta.env.VITE_APP_NAME || 'CARGOSPACE BOOKING';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) =>
        name === 'auth/forgot-password'
            ? null
            : name.startsWith('auth/')
            ? AuthLayout
            : name.startsWith('admin/')
              ? AdminLayout
              : null,
    strictMode: true,
    progress: {
        color: '#4B5563',
    },
});
