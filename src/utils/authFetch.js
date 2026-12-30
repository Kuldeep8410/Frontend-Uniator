// Works like fetch, and adds the login token that the backend checks.
export default async function authFetch(url, options = {}) {
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem("UserData"));
    } catch {
        // Unreadable saved data is treated as logged out
    }

    const headers = { ...options.headers };
    if (user?.token) headers.Authorization = `Bearer ${user.token}`;

    const response = await fetch(url, { ...options, headers });

    // The session is missing or has expired: clear it and send the user to the right login page
    if (response.status === 401 && user) {
        const body = await response.clone().json().catch(() => ({}));
        if (body.code === "LOGIN_REQUIRED") {
            localStorage.removeItem("UserData");
            const role = user.role || user.data?.role;
            const loginPages = { "Admin-user": "/admin-login", Administrator: "/administrator-login" };
            window.location.assign(loginPages[role] || "/login");
        }
    }

    return response;
}
