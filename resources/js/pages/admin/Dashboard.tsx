import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return <Head title="Operations Dashboard" />;
}

export function DataTable({
    headings,
    rows,
}: {
    headings: string[];
    rows: (string | React.ReactNode)[][];
}) {
    return (
        <div className="admin-table-scroll">
            <table className="admin-table">
                <thead>
                    <tr>
                        {headings.map((heading) => (
                            <th key={heading}>{heading}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.length ? (
                        rows.map((row, index) => (
                            <tr key={index}>
                                {row.map((value, i) => (
                                    <td key={i}>{value}</td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={headings.length}>No records to show.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
