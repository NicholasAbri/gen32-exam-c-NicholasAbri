// Talks to the back end. baseUrl is the address of the server.
export function createApi(baseUrl) {
    async function request(path, options) {
        const response = await fetch(baseUrl + path, options);

        if (response.status === 204) {
            return undefined;
        }

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || data.message || "Request failed");
        }
        return data;
    }

    return {
        getBread: () => request("/api/bread"),
        addBread: (data) =>
            request("/api/bread", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            }),
        removeBread: (id) => request("/api/bread/" + id, { method: "DELETE" }),
    };
}
