import ContextDev from "context.dev";
import type { Request, Response } from "express";

export interface SearchClient {
  search: (params: {
    query: string;
    index: { id: "web" };
    limit: number;
  }) => Promise<{ results?: Array<{ title?: string; url?: string; description?: string }> }>;
}

export function createPhysioSearchHandler(clientOverride?: SearchClient) {
  return async (req: Request, res: Response): Promise<void> => {
    const rawQuery = req.body?.query;
    if (typeof rawQuery !== "string" || !rawQuery.trim()) {
      res.status(400).json({ error: "Please enter a valid physiotherapy question or topic." });
      return;
    }

    const apiKey = process.env.CONTEXT_DEV_API_KEY;
    if (!clientOverride && !apiKey) {
      res.status(503).json({
        error: "Server search is not configured yet. Add CONTEXT_DEV_API_KEY to your .env file.",
      });
      return;
    }

    try {
      const client =
        clientOverride ??
        new ContextDev({
          apiKey,
          timeout: 30_000,
          maxRetries: 1,
        });

      const sanitizedQuery = `physiotherapy rehabilitation ${rawQuery.trim()}`;
      const search = await client.search({
        query: sanitizedQuery,
        index: { id: "web" },
        limit: 5,
      });

      const results = Array.isArray(search?.results) ? search.results : [];
      if (results.length === 0) {
        res.status(200).json({ results: [], message: "No matching clinical resources found." });
        return;
      }

      res.status(200).json({ results });
    } catch (error) {
      if (error instanceof ContextDev.APIError) {
        const payload = error.error as { error_code?: string } | undefined;
        if (payload?.error_code === "USAGE_EXCEEDED") {
          res.status(402).json({ error: "Context.dev credits exceeded." });
          return;
        }
        res.status(502).json({ error: "Context.dev search request failed." });
        return;
      }
      res.status(500).json({ error: "Unexpected server error while searching." });
    }
  };
}
