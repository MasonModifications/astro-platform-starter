import type { APIRoute } from 'astro';

export const prerender = false;

const PASSWORDS = {
    supervisor: 'TUR101',
    employee: 'TUR101EPL'
};

export const POST: APIRoute = async ({ request, cookies }) => {
    try {
        const body = await request.json();
        const { password, role } = body;

        if (role === 'supervisor' && password === PASSWORDS.supervisor) {
            cookies.set('auth_role', 'supervisor', { path: '/', maxAge: 60 * 60 * 24 }); // 1 day
            return new Response(JSON.stringify({ success: true }), { status: 200 });
        }
        
        if (role === 'employee' && password === PASSWORDS.employee) {
            cookies.set('auth_role', 'employee', { path: '/', maxAge: 60 * 60 * 24 });
            return new Response(JSON.stringify({ success: true }), { status: 200 });
        }

        return new Response(JSON.stringify({ success: false, error: 'Invalid password' }), { status: 401 });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 });
    }
};

export const DELETE: APIRoute = async ({ cookies }) => {
    cookies.delete('auth_role', { path: '/' });
    return new Response(JSON.stringify({ success: true }), { status: 200 });
};
