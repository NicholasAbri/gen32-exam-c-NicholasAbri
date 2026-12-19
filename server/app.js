import express from "express";
import cors from "cors";

export function createApp(Bread, { clientUrl } = {}) {
    const app = express();

    // Cross-origin access is disabled unless a client URL is explicitly configured.
    app.use(cors({ origin: clientUrl || false }));
    app.use(express.json());

    app.get("/health", (req, res) => {
        res.json({ status: "ok" });
    });

    app.get("/api/bread", async (req, res, next) => {
        try {
            const filter = {};
            if (req.query.status) filter.status = req.query.status;
            if (req.query.inStock !== undefined) filter.inStock = req.query.inStock === "true";

            const query = Bread.find(filter);
            const bread = typeof query.sort === "function"
                ? await query.sort({ createdAt: -1 })
                : await query;
            res.json(bread);
        } catch (error) {
            next(error);
        }
    });

    app.get("/api/bread/:id", async (req, res, next) => {
        try {
            const bread = await Bread.findById(req.params.id);
            if (!bread) return res.status(404).json({ error: "Bread not found" });
            res.json(bread);
        } catch (error) {
            next(error);
        }
    });

    app.post("/api/bread", async (req, res, next) => {
        try {
            const allowed = {};
            ["name", "price", "status", "inStock"].forEach((key) => {
                if (req.body[key] !== undefined) allowed[key] = req.body[key];
            });
            const bread = await Bread.create(allowed);
            res.status(201).json(bread);
        } catch (error) {
            next(error);
        }
    });

    app.patch("/api/bread/:id/stock", async (req, res, next) => {
        try {
            const bread = await Bread.findByIdAndUpdate(
                req.params.id,
                { inStock: req.body.inStock },
                { new: true },
            );
            if (!bread) return res.status(404).json({ error: "Bread not found" });
            res.json(bread);
        } catch (error) {
            next(error);
        }
    });

    app.delete("/api/bread/:id", async (req, res, next) => {
        try {
            const deleted = await Bread.findByIdAndDelete(req.params.id);
            if (!deleted) return res.status(404).json({ error: "Bread not found" });
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    });

    app.use((req, res) => {
        res.status(404).json({ error: "Route not found" });
    });

    app.use((error, req, res, next) => {
        if (error instanceof SyntaxError && "body" in error) {
            return res.status(400).json({ error: "Invalid JSON" });
        }
        if (error.name === "CastError" || (req.params.id && !/^f\d+$/.test(req.params.id) && !/^[0-9a-fA-F]{24}$/.test(req.params.id))) {
            return res.status(400).json({ error: "Invalid id" });
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: "Server error" });
    });

    return app;
}
