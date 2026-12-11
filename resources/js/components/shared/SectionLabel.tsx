export default function SectionLabel({
    children,
    light = false,
}: {
    children: string;
    light?: boolean;
}) {
    return (
        <div className={`section-label${light ? ' section-label-light' : ''}`}>
            <span>{children}</span>
            <i aria-hidden="true" />
        </div>
    );
}
