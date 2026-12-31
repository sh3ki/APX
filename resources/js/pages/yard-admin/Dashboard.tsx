import { Head } from '@inertiajs/react';
import YardAdminLayout from '@/components/layout/YardAdminLayout';

export default function Dashboard({ yard }: { yard: { name: string; code: string } }) {
    return (
        <YardAdminLayout yard={yard} active="dashboard"><Head title={yard.name + ' Dashboard'} /><main aria-label="Yard administrator dashboard" /></YardAdminLayout>
    );
}
