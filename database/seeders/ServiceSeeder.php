<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            ['Container Yard Operations', 'container-yard-operations', 'Organized container positioning, storage, inspection and movement within the yard.', 'Yard operations are coordinated around container positioning, planned movements and clear operational processes.', 'yard-lanes.webp', 'warehouse'],
            ['Container Handling', 'container-handling', 'Safe and efficient lifting, loading and unloading of shipping containers.', 'Container handling is planned and coordinated with suitable equipment and yard procedures.', 'container-handling.webp', 'container'],
            ['Truck Coordination', 'truck-coordination', 'Coordinated truck arrivals, departures and container loading operations.', 'Arrival and departure coordination helps organize truck movements and reduce avoidable congestion.', 'truck-coordination.webp', 'truck'],
            ['Logistics Support', 'logistics-support', 'Operational support for container-related logistics requirements.', 'Practical planning and operations support for container-related requirements.', 'logistics-support.webp', 'box'],
            ['Scheduling & Coordination', 'scheduling-coordination', 'Proactive scheduling and resource coordination for container and yard activity.', 'Scheduling support helps align requested activities and available operational resources.', 'scheduling.webp', 'calendar'],
            ['Efficient Cargo Movement', 'efficient-cargo-movement', 'Coordinated container flow between yard and truck operations.', 'A structured approach to container movement, handover and operational updates.', 'cargo-movement.webp', 'arrows'],
        ];

        foreach ($services as [$name, $slug, $short, $description, $image, $icon]) {
            Service::updateOrCreate(['slug' => $slug], [
                'name' => $name,
                'short_description' => $short,
                'description' => $description,
                'image_path' => "images/services/{$image}",
                'icon' => $icon,
                'is_active' => true,
                'display_order' => array_search($slug, array_column($services, 1), true) + 1,
            ]);
        }
    }
}
