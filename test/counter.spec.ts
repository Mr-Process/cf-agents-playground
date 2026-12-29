/**
 * Novaterra Ventures LLC
 * Tests for the Counter agent in cf-agents-playground.
 */

import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const AGENT_URL = "http://example.com/agents/counter/agent-123";

function call(path = "", init?: RequestInit): Promise<Response> {
	const request = new Request(`${AGENT_URL}${path}`, init);
	return exports.default.fetch(request);
}

describe("Counter agent", () => {
	it("starts at zero", async () => {
		const response = await call("");
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ count: 0 });
	});

	it("increments over HTTP and persists across requests", async () => {
		const first = await call("", { method: "POST" });
		expect(await first.json()).toEqual({ count: 1 });

		const second = await call("", { method: "POST" });
		expect(await second.json()).toEqual({ count: 2 });

		const read = await call("");
		expect(await read.json()).toEqual({ count: 2 });
	});

	it("returns 404 for an unknown route", async () => {
		const response = await exports.default.fetch(
			new Request("http://example.com/not-an-agent"),
		);
		expect(response.status).toBe(404);
	});
});
