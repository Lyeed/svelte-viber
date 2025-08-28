import { describe, it, expect } from "vitest";
import { validateFormString, validateApiKey, validateLength } from "./validation";

describe("Validation Utils", () => {
	describe("validateFormString()", () => {
		it("throws error for null value", () => {
			expect(() => validateFormString(null, "Test")).toThrow("Test is required");
		});

		it("throws error for non-string value", () => {
			const file = new File(["content"], "test.txt");
			expect(() => validateFormString(file, "Test")).toThrow("Test must be a string");
		});

		it("returns string value for valid string", () => {
			expect(validateFormString("valid string", "Test")).toBe("valid string");
		});
	});

	describe("validateApiKey()", () => {
		it("returns true for valid API key", () => {
			expect(validateApiKey("sk-test123")).toBe(true);
		});

		it("returns false for invalid API key", () => {
			expect(validateApiKey("invalid-key")).toBe(false);
		});
	});

	describe("validateLength()", () => {
		it("returns errors for too short value", () => {
			const result = validateLength("hi", 3, 10, "Test");
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("Test must be at least 3 characters long");
		});

		it("returns errors for too long value", () => {
			const result = validateLength("toolongvalue", 3, 5, "Test");
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("Test must be less than 5 characters");
		});

		it("returns valid for correct length", () => {
			const result = validateLength("valid", 3, 10, "Test");
			expect(result.valid).toBe(true);
			expect(result.errors).toHaveLength(0);
		});
	});
});
