<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\ContactInquiry;
use App\Models\ContainerYard;
use App\Models\YardBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminPortalController extends Controller
{
    public function inquiries(Request $request)
    {
        $search = trim((string) $request->string('search'));
        $status = (string) $request->input('status', '');
        $inquiries = ContactInquiry::query()
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('reference_number', 'like', "%{$search}%")
                    ->orWhere('full_name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('company_name', 'like', "%{$search}%")
                    ->orWhere('inquiry_type', 'like', "%{$search}%");
            }))
            ->when($status, fn ($query) => $query->where('status', $status))
            ->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/Inquiries', [
            'inquiries' => $inquiries,
            'filters' => ['search' => $search, 'status' => $status],
            'statuses' => ContactInquiry::STATUSES,
        ]);
    }

    public function inquiry(ContactInquiry $inquiry)
    {
        return Inertia::render('admin/InquiryDetail', [
            'inquiry' => $inquiry,
            'statuses' => ContactInquiry::STATUSES,
        ]);
    }

    public function updateInquiry(Request $request, ContactInquiry $inquiry)
    {
        $data = $request->validate(['status' => ['required', Rule::in(ContactInquiry::STATUSES)]]);
        $inquiry->update([
            'status' => $data['status'],
            'replied_at' => $data['status'] === 'Replied' ? ($inquiry->replied_at ?? now()) : $inquiry->replied_at,
        ]);

        return back()->with('success', 'Inquiry status updated.');
    }
    public function dashboard()
    {
        return Inertia::render('admin/Dashboard');
    }

    public function containerYards(Request $request)
    {
        $search = trim((string) $request->string('search'));
        $yards = ContainerYard::query()
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%");
            }))
            ->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/ContainerYards', [
            'yards' => $yards,
            'filters' => ['search' => $search],
        ]);
    }

    public function storeContainerYard(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'code' => ['required', 'string', 'max:40', 'alpha_dash', 'unique:container_yards,code'],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
        ]);
        $data['is_active'] = (bool) ($data['is_active'] ?? false);
        ContainerYard::create($data);

        return back()->with('success', 'Container yard created successfully.');
    }

    public function updateContainerYard(Request $request, ContainerYard $containerYard)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'code' => ['required', 'string', 'max:40', 'alpha_dash', 'unique:container_yards,code,'.$containerYard->id],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
        ]);
        $data['is_active'] = (bool) ($data['is_active'] ?? false);
        $containerYard->update($data);

        return back()->with('success', 'Container yard updated successfully.');
    }

    public function destroyContainerYard(ContainerYard $containerYard)
    {
        if (YardBooking::where('container_yard_id', $containerYard->id)->exists()) {
            return back()->withErrors(['yard' => 'This container yard cannot be deleted because it has existing bookings.']);
        }

        $containerYard->delete();

        return back()->with('success', 'Container yard deleted successfully.');
    }

    public function users(Request $request)
    {
        $search = trim((string) $request->string('search'));
        $role = (string) $request->input('role', 'client');
        $users = User::query()->with('containerYard')
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('company_name', 'like', "%{$search}%");
            }))
            ->when($role, fn ($query) => $query->where('role', $role))
            ->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/Users', [
            'users' => $users,
            'filters' => ['search' => $search, 'role' => $role],
            'yards' => ContainerYard::where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
        ]);
    }

    public function editUser(User $user)
    {
        return Inertia::render('admin/UserEdit', ['user' => $user->only(['id', 'name', 'email', 'username', 'role', 'is_active', 'is_admin', 'is_container_yard_admin', 'company_name', 'business_address', 'company_type', 'position', 'mobile_number'])]);
    }

    public function storeUser(Request $request)
    {
        $role = (string) $request->input('role');
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:254', 'unique:users,email'],
            'username' => ['nullable', 'string', 'alpha_dash', 'max:40', 'unique:users,username'],
            'password' => ['required', 'string', 'min:12', 'confirmed'],
            'container_yard_id' => [Rule::requiredIf($role === 'yard_admin'), 'nullable', 'integer', 'exists:container_yards,id'],
            'company_name' => [Rule::requiredIf($role === 'client'), 'nullable', 'string', 'max:180'],
            'business_address' => [Rule::requiredIf($role === 'client'), 'nullable', 'string', 'max:1000'],
            'company_type' => [Rule::requiredIf($role === 'client'), 'nullable', 'in:Trucking Company,Broker,Forwarder,Consignee,Shipping Line'],
            'position' => [Rule::requiredIf($role === 'client'), 'nullable', 'string', 'max:120'],
            'mobile_number' => [Rule::requiredIf($role === 'client'), 'nullable', 'regex:/^09\d{2} \d{3} \d{4}$/'],
            'role' => ['required', 'in:client,admin,yard_admin'],
            'is_active' => ['boolean'],
        ]);
        User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'username' => $data['username'] ?? null,
            'password' => Hash::make($data['password']),
            'role' => $role,
            'is_active' => (bool) ($data['is_active'] ?? false),
            'is_admin' => $role === 'admin',
            'is_container_yard_admin' => $role === 'yard_admin',
            'container_yard_id' => $role === 'yard_admin' ? $data['container_yard_id'] : null,
            'company_name' => $role === 'client' ? $data['company_name'] : null,
            'business_address' => $role === 'client' ? $data['business_address'] : null,
            'company_type' => $role === 'client' ? $data['company_type'] : null,
            'position' => $role === 'client' ? $data['position'] : null,
            'mobile_number' => $role === 'client' ? $data['mobile_number'] : null,
            'registration_status' => User::REGISTRATION_APPROVED,
        ]);

        return back()->with('success', 'User created successfully.');
    }

    public function updateUser(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:254', 'unique:users,email,'.$user->id],
            'username' => ['nullable', 'string', 'max:40', 'unique:users,username,'.$user->id],
            'role' => ['required', 'in:client,admin,yard_admin'],
            'is_active' => ['boolean'],
        ]);
        $data['is_active'] = (bool) ($data['is_active'] ?? false);
        $data['is_admin'] = $data['role'] === 'admin';
        $data['is_container_yard_admin'] = $data['role'] === 'yard_admin';
        $user->update($data);

        return redirect('/admin/users')->with('success', 'User updated successfully.');
    }

    public function destroyUser(Request $request, User $user)
    {
        abort_if($request->user()->is($user), 422, 'You cannot delete your own administrator account.');
        $user->delete();

        return back()->with('success', 'User deleted successfully.');
    }

    public function registrations(Request $request)
    {
        $search = trim((string) $request->string('search'));
        $status = (string) $request->input('status', 'pending');
        $registrations = User::with('registrationAttachments')
            ->whereNotNull('company_name')
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('company_name', 'like', "%{$search}%");
            }))
            ->when($status, fn ($query) => $query->where('registration_status', $status))
            ->latest()->paginate(15)->withQueryString();

        return Inertia::render('admin/Registrations', ['registrations' => $registrations, 'filters' => ['search' => $search, 'status' => $status]]);
    }

    public function updateRegistration(Request $request, User $user)
    {
        $data = $request->validate(['registration_status' => ['required', 'in:approved,inactive']]);
        $user->update(['registration_status' => $data['registration_status'], 'is_active' => $data['registration_status'] === 'approved']);

        return back()->with('success', $data['registration_status'] === 'approved' ? 'Registration approved.' : 'Registration declined.');
    }
}
