export async function httpRequest({ url, header, method, body }) {
    let data = null;

    const response = await fetch(url, {
        method,
        headers: {
            "Content-Type": "application/json",
            ...header
        },
        body: body ? JSON.stringify(body) : undefined
    });


    if (response.status !== 204) {
        const text = await response.text();

        try {
            data = text ? JSON.parse(text) : null;
        } catch {
            data = { message: "Invalid JSON response" };
        }
    }

    const result = {
        data,
        status: response.status
    };

    if (!response.ok) {
        const error = new Error(data?.message || "Request failed");
        error.data = data;
        error.status = response.status;
        throw error;
    }

    return result;
}





