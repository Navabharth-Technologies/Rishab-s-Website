import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Request, Response } from "express";
import { createPhysioSearchHandler, type SearchClient } from "./contextRoute";

function createMockRes() {
  let statusCode = 200;
  let body: unknown = null;
  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(data: unknown) {
      body = data;
      return this;
    },
  } as unknown as Response;
  return {
    res,
    getStatus: () => statusCode,
    getBody: () => body,
  };
}

describe("POST /api/physio-search", () => {
  it("returns 400 for empty or invalid query", async () => {
    const handler = createPhysioSearchHandler({
      search: async () => ({ results: [] }),
    });
    const { res, getStatus, getBody } = createMockRes();
    await handler({ body: { query: "   " } } as Request, res);
    assert.equal(getStatus(), 400);
    assert.deepEqual(getBody(), {
      error: "Please enter a valid physiotherapy question or topic.",
    });
  });

  it("returns 200 with empty message when no results are found", async () => {
    const handler = createPhysioSearchHandler({
      search: async () => ({ results: [] }),
    });
    const { res, getStatus, getBody } = createMockRes();
    await handler({ body: { query: "dry needling" } } as Request, res);
    assert.equal(getStatus(), 200);
    assert.deepEqual(getBody(), {
      results: [],
      message: "No matching clinical resources found.",
    });
  });

  it("returns 200 with search results from Context.dev client", async () => {
    const mockClient: SearchClient = {
      search: async ({ query }) => {
        assert.match(query, /physiotherapy rehabilitation sciatica/);
        return {
          results: [
            {
              title: "Sciatica Physiotherapy Guide",
              url: "https://example.com/sciatica",
              description: "Evidence-based lumbar traction and mobilization.",
            },
          ],
        };
      },
    };
    const handler = createPhysioSearchHandler(mockClient);
    const { res, getStatus, getBody } = createMockRes();
    await handler({ body: { query: "sciatica" } } as Request, res);
    assert.equal(getStatus(), 200);
    assert.deepEqual(getBody(), {
      results: [
        {
          title: "Sciatica Physiotherapy Guide",
          url: "https://example.com/sciatica",
          description: "Evidence-based lumbar traction and mobilization.",
        },
      ],
    });
  });
});
