import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ApxSelect({ value, options, placeholder, onChange, disabled = false, name, required = false }: { value: string; options: { value: string; label: string }[]; placeholder: string; onChange: (value: string) => void; disabled?: boolean; name?: string; required?: boolean }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const selected = options.find((option) => option.value === value)?.label;
    useEffect(() => { const close = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false); }; document.addEventListener('pointerdown', close); return () => document.removeEventListener('pointerdown', close); }, []);
    return <div className={`apx-select${open ? ' is-open' : ''}`} ref={ref}><button type="button" className="apx-select-trigger" aria-haspopup="listbox" aria-expanded={open} aria-disabled={disabled} disabled={disabled} onClick={() => { if (!disabled) setOpen((state) => !state); }}><span className={!selected ? 'is-placeholder' : ''}>{selected || placeholder}</span><ChevronDown size={18} aria-hidden="true" /></button>{open && !disabled && <div className="apx-select-menu" role="listbox">{options.map((option) => <button key={option.value} type="button" role="option" aria-selected={option.value === value} className={option.value === value ? 'is-selected' : ''} onClick={() => { onChange(option.value); setOpen(false); }}>{option.label}</button>)}</div>}{name && <input type="hidden" name={name} value={value} required={required} />}</div>;
}
