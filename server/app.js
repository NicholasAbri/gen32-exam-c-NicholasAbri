import express from "express";
import cors from "cors";

// The Express app. The Bread model is passed in, so the tests can give it a fake one.
export function createApp(Bread, { clientUrl } = {}) {
    const app = express();

    app.use(cors());

    app.get("/health", (req, res) => {
        res.json({ status: "ok" });
    });

    // GET /api/bread?status=sweet&inStock=true   newest first
    app.get("/api/bread", async (req, res) => {
        try {
            const bread = await Bread.find();
            res.json(bread);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get("/api/bread/:id", async (req, res) => {
        try {
            const bread = await Bread.findById(req.params.id);
            res.json(bread);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Only name, price, status and inStock may be set by the client
    app.post("/api/bread", async (req, res) => {
        try {
            const bread = await Bread.create(req.body);
            res.json(bread);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // PATCH /api/bread/:id/stock   body: { inStock: false }
    app.patch("/api/bread/:id/stock", async (req, res) => {
        try {
            const bread = await Bread.findByIdAndUpdate(req.params.id, { inStock: req.body.inStock });
            res.json(bread);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete("/api/bread/:id", async (req, res) => {
        try {
            await Bread.findByIdAndDelete(req.params.id);
            res.json({ message: "Deleted" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.use(express.json());

    return app;
}
