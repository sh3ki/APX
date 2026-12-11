import { Box, Container, Truck, Warehouse } from 'lucide-react';

const capabilities = [
    { label: 'Container Handling', icon: Container },
    { label: 'Yard Operations', icon: Warehouse },
    { label: 'Truck Coordination', icon: Truck },
    { label: 'Logistics Support', icon: Box },
];

export default function Capabilities() {
    return (
        <div className="capabilities">
            <div className="capabilities-inner container">
                {capabilities.map(({ label, icon: Icon }) => (
                    <div className="capability" key={label}>
                        <Icon aria-hidden="true" strokeWidth={1.8} />
                        <strong>{label}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
}
