import { describe, it, expect, beforeEach, vi } from "vitest";
import { RateLimiter } from "./RateLimiter";

describe("RateLimiter", () => {
	let rateLimiter: RateLimiter;

	beforeEach(() => {
		rateLimiter = new RateLimiter(3, 1000); // 3 requests per 1000ms
		vi.useFakeTimers();
	});

	it("allows requests within limit", () => {
		expect(rateLimiter.check("user1")).toBe(true);
		expect(rateLimiter.check("user1")).toBe(true);
		expect(rateLimiter.check("user1")).toBe(true);
	});

	it("blocks requests exceeding limit", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user1");
		rateLimiter.check("user1");

		expect(rateLimiter.check("user1")).toBe(false);
	});

	it("resets after time window", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user1");
		rateLimiter.check("user1");
		expect(rateLimiter.check("user1")).toBe(false);

		// Fast forward past the window
		vi.advanceTimersByTime(1001);

		expect(rateLimiter.check("user1")).toBe(true);
	});

	it("handles different users separately", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user1");
		rateLimiter.check("user1");

		expect(rateLimiter.check("user1")).toBe(false);
		expect(rateLimiter.check("user2")).toBe(true);
	});

	it("provides correct status", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user1");

		const status = rateLimiter.getStatus("user1");
		expect(status.count).toBe(2);
		expect(status.remaining).toBe(1);
		expect(status.resetTime).toBeTypeOf("number");
	});

	it("resets specific user", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user1");
		rateLimiter.check("user1");

		rateLimiter.reset("user1");
		expect(rateLimiter.check("user1")).toBe(true);
	});

	it("resets all users", () => {
		rateLimiter.check("user1");
		rateLimiter.check("user2");

		rateLimiter.reset();

		const status1 = rateLimiter.getStatus("user1");
		const status2 = rateLimiter.getStatus("user2");

		expect(status1.count).toBe(0);
		expect(status2.count).toBe(0);
	});
});
