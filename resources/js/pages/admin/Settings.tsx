import { Head, useForm } from '@inertiajs/react';

type SettingsData = {
    public_display_name: string;
    contact_email: string;
    contact_phone: string;
    office_address: string;
    yard_address: string;
    office_hours: string;
    map_url: string;
    notification_email: string;
    logo: File | null;
};
type SettingKey = Exclude<keyof SettingsData, 'logo'>;
export default function Settings({
    settings,
}: {
    settings: Record<string, string>;
}) {
    const form = useForm<SettingsData>({
        public_display_name: settings.public_display_name ?? '',
        contact_email: settings.contact_email ?? '',
        contact_phone: settings.contact_phone ?? '',
        office_address: settings.office_address ?? '',
        yard_address: settings.yard_address ?? '',
        office_hours: settings.office_hours ?? '',
        map_url: settings.map_url ?? '',
        notification_email: settings.notification_email ?? '',
        logo: null,
    });
    const fields: [SettingKey, string, string?][] = [
        ['public_display_name', 'Public display name'],
        ['contact_email', 'Public contact email', 'email'],
        ['contact_phone', 'Public phone'],
        ['office_address', 'Office address'],
        ['yard_address', 'Yard address'],
        ['office_hours', 'Office hours'],
        ['map_url', 'Verified map URL', 'url'],
        ['notification_email', 'Administrator notification email', 'email'],
    ];
    return (
        <>
            <Head title="Company Settings" />
            <div className="admin-page-heading">
                <div>
                    <span>PUBLIC BUSINESS INFORMATION</span>
                    <h1>Company Settings</h1>
                    <p>
                        Enter only verified company contact and location
                        details.
                    </p>
                </div>
            </div>
            <form
                className="admin-panel admin-settings-form"
                encType="multipart/form-data"
                onSubmit={(event) => {
                    event.preventDefault();
                    form.patch('/admin/settings');
                }}
            >
                <div className="form-grid two">
                    {fields.map(([key, label, type]) => (
                        <label key={key}>
                            {label}
                            <input
                                type={type ?? 'text'}
                                value={form.data[key]}
                                onChange={(event) =>
                                    form.setData(key, event.target.value)
                                }
                            />
                        </label>
                    ))}
                    <label>
                        Approved APX logo
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(event) =>
                                form.setData(
                                    'logo',
                                    event.target.files?.[0] ?? null,
                                )
                            }
                        />
                    </label>
                </div>
                <p className="admin-note">
                    Contact details stay hidden on the public website until you
                    enter them here. The notification email is never shared with
                    website visitors. Logo uploads replace the public brand
                    image.
                </p>
                <button
                    className="button button-primary"
                    disabled={form.processing}
                >
                    Save company settings
                </button>
            </form>
        </>
    );
}
