export async function api(path, { method = "GET", body } = {}) {
    const token = localStorage.getItem("token");

    const res = await fetch(path, {
        method,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: "Bearer " + token }),
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status == 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
    }

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || '${res.status} ${res.statusText}');
    }
    
    const text = await res.text();
    return text ? JSON.parse(text) : null;
}    