import { Head, useForm } from '@inertiajs/react';
import type { Service } from '@/types/apx';

export default function Services({ services }: { services: Service[] }) {
    return (
        <>
            <Head title="Service Management" />
            <div className="admin-page-heading">
                <div>
                    <span>PUBLIC CONTENT</span>
                    <h1>Services</h1>
                    <p>
                        Manage active service categories and public
                        descriptions.
                    </p>
                </div>
            </div>
            <div className="admin-edit-list">
                {services.map((service) => (
                    <ServiceEditor service={service} key={service.id} />
                ))}
            </div>
        </>
    );
}

function ServiceEditor({ service }: { service: Service }) {
    const form = useForm({
        name: service.name,
        short_description: service.short_description,
        description: service.description,
        display_order: service.display_order ?? 0,
        is_active: service.is_active ?? true,
        image: null as File | null,
    });
    return (
        <form
            className="admin-panel admin-service-editor"
            encType="multipart/form-data"
            onSubmit={(event) => {
                event.preventDefault();
                form.patch(`/admin/services/${service.id}`);
            }}
        >
            <div className="admin-service-image">
                <img
                    src={`/${service.image_path}`}
                    alt="Current service image"
                />
                <label>
                    Replace image
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) =>
                            form.setData('image', e.target.files?.[0] ?? null)
                        }
                    />
                </label>
            </div>
            <div className="admin-service-fields">
                <div className="form-grid two">
                    <label>
                        Service name
                        <input
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                        />
                    </label>
                    <label>
                        Display order
                        <input
                            type="number"
                            min="0"
                            value={form.data.display_order}
                            onChange={(e) =>
                                form.setData(
                                    'display_order',
                                    Number(e.target.value),
                                )
                            }
                        />
                    </label>
                    <label className="full-span">
                        Short description
                        <input
                            value={form.data.short_description}
                            onChange={(e) =>
                                form.setData(
                                    'short_description',
                                    e.target.value,
                                )
                            }
                        />
                    </label>
                    <label className="full-span">
                        Description
                        <textarea
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                        />
                    </label>
                </div>
                <label className="admin-checkbox">
                    <input
                        type="checkbox"
                        checked={form.data.is_active}
                        onChange={(e) =>
                            form.setData('is_active', e.target.checked)
                        }
                    />{' '}
                    Active and available on the public website
                </label>
                <button
                    className="button button-primary"
                    disabled={form.processing}
                >
                    Save service
                </button>
            </div>
        </form>
    );
}
