import {
    ArrowDownWideNarrow,
    Box,
    CalendarDays,
    Container,
    Truck,
    Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
    container: Container,
    warehouse: Warehouse,
    truck: Truck,
    box: Box,
    calendar: CalendarDays,
    arrows: ArrowDownWideNarrow,
};
export default function ServiceIcon({
    name,
    size = 27,
}: {
    name: string;
    size?: number;
}) {
    const Icon = icons[name] ?? Box;
    return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}
