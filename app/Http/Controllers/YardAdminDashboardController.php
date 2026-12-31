<?php

namespace App\Http\Controllers;

use App\Models\ContainerYard;
use App\Models\ShippingLine;
use App\Models\YardBooking;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class YardAdminDashboardController extends Controller
{
    public function __invoke(string $containerYardCode): Response
    {
        $yard = ContainerYard::where('code', $containerYardCode)->where('is_active', true)->firstOrFail();

        return Inertia::render('yard-admin/Dashboard', ['yard' => $yard]);
    }

    public function shippingLines(Request $request, string $containerYardCode): Response
    {
        $yard = $request->attributes->get('containerYard');

        return Inertia::render('yard-admin/ShippingLines', [
            'yard' => $yard,
            'shippingLines' => ShippingLine::where('container_yard_id', $yard->id)->orderBy('name')->get(),
        ]);
    }

    public function storeShippingLine(Request $request, string $containerYardCode)
    {
        $yard = $request->attributes->get('containerYard');
        $data = $request->validate([
            'name' => ['required', 'string', 'max:180'],
            'code' => ['required', 'string', 'max:40', 'alpha_dash', Rule::unique('shipping_lines', 'code')->where('container_yard_id', $yard->id)],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['boolean'],
        ]);
        $data['container_yard_id'] = $yard->id;
        $data['is_active'] = (bool) ($data['is_active'] ?? false);
        ShippingLine::create($data);

        return back()->with('success', 'Shipping line added successfully.');
    }

    public function updateShippingLine(Request $request, string $containerYardCode, ShippingLine $shippingLine)
    {
        $yard = $request->attributes->get('containerYard');
        abort_unless((int) $shippingLine->container_yard_id === (int) $yard->id, 404);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:180'],
            'code' => ['required', 'string', 'max:40', 'alpha_dash', Rule::unique('shipping_lines', 'code')->where('container_yard_id', $yard->id)->ignore($shippingLine->id)],
            'description' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['boolean'],
        ]);
        $data['is_active'] = (bool) ($data['is_active'] ?? false);
        $shippingLine->update($data);

        return back()->with('success', 'Shipping line updated successfully.');
    }

    public function destroyShippingLine(Request $request, string $containerYardCode, ShippingLine $shippingLine)
    {
        $yard = $request->attributes->get('containerYard');
        abort_unless((int) $shippingLine->container_yard_id === (int) $yard->id, 404);
        abort_if(YardBooking::where('shipping_line_id', $shippingLine->id)->exists(), 422, 'This shipping line cannot be deleted because it is used by a booking.');
        $shippingLine->delete();

        return back()->with('success', 'Shipping line deleted successfully.');
    }
}
