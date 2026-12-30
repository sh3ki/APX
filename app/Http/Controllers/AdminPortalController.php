<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminPortalController extends Controller
{
    public function dashboard()
    {
        return Inertia::render('admin/Dashboard');
    }

    public function users(Request $request)
    {
        $search = trim((string) $request->string('search'));
        $role = (string) $request->input('role', '');
        $users = User::query()
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('company_name', 'like', "%{$search}%");
            }))
            ->when($role, fn ($query) => $query->where('role', $role))
            ->latest()->paginate(20)->withQueryString();

        return Inertia::render('admin/Users', ['users' => $users, 'filters' => ['search' => $search, 'role' => $role]]);
    }

    public function editUser(User $user)
    {
        return Inertia::render('admin/UserEdit', ['user' => $user->only(['id', 'name', 'email', 'username', 'role', 'is_active', 'is_admin', 'is_container_yard_admin', 'company_name', 'business_address', 'company_type', 'contact_person', 'position', 'mobile_number'])]);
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
