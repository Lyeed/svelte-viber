import { describe, it, expect } from "vitest";
import { validateFormData } from "./prompt.action";
import { validateFormString } from "$lib/utils/validation";

describe("Validation Functions", () => {
	describe("validateFormString", () => {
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

	describe("validateFormData", () => {
		it("returns errors for missing required fields", () => {
			const result = validateFormData(null, null, null);

			expect(result.errors).toContain("Prompt is required");
			expect(result.errors).toContain("API Key is required");
			expect(result.prompt).toBe("");
			expect(result.apiKey).toBe("");
			expect(result.code).toBe("");
		});

		it("validates prompt length constraints", () => {
			const shortPrompt = validateFormData("hi", "sk-test", null);
			expect(shortPrompt.errors).toContain("Prompt must be at least 3 characters long");

			const longPrompt = validateFormData("a".repeat(513), "sk-test", null);
			expect(longPrompt.errors).toContain("Prompt must be less than 512 characters");
		});

		it("validates API key format", () => {
			const result = validateFormData("valid prompt", "invalid-key", null);
			expect(result.errors).toContain("Valid OpenAI API key is required");
		});

		it("handles optional code field", () => {
			const withoutCode = validateFormData("valid prompt", "sk-test", null);
			expect(withoutCode.code).toBe("");
			expect(withoutCode.errors).not.toContain(expect.stringContaining("Code"));

			const withCode = validateFormData("valid prompt", "sk-test", "<div>code</div>");
			expect(withCode.code).toBe("<div>code</div>");
		});

		it("returns no errors for valid input", () => {
			const result = validateFormData("valid prompt", "sk-test123", "<div>code</div>");

			expect(result.errors).toHaveLength(0);
			expect(result.prompt).toBe("valid prompt");
			expect(result.apiKey).toBe("sk-test123");
			expect(result.code).toBe("<div>code</div>");
		});

		it("combines multiple validation errors", () => {
			const result = validateFormData("hi", "invalid", null);

			expect(result.errors).toContain("Prompt must be at least 3 characters long");
			expect(result.errors).toContain("Valid OpenAI API key is required");
		});
	});
});
