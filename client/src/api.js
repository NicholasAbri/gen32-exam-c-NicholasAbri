// Talks to the back end. baseUrl is the address of the server.
export function createApi(baseUrl) {
    async function request(path, options) {
        const response = await fetch(baseUrl + path, options);
        return response.json();
    }

    return {
        getBread: () => request("/api/bread"),
        addBread: (data) =>
            request("/api/bread", {
                method: "POST",
                body: JSON.stringify(data),
            }),
        removeBread: (id) => request("/api/bread/" + id, { method: "DELETE" }),
    };
}
