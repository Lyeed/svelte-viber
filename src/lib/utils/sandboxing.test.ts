import { describe, it, expect } from "vitest";
import { prepareSandboxSrcDoc } from "./sandboxing";

describe("prepareSandboxSrcDoc()", () => {
	describe("JavaScript injection", () => {
		it("should inject JavaScript code with Sandbox instantiation", () => {
			const js = "console.log('Hello World');";
			const result = prepareSandboxSrcDoc(js, null);

			expect(result).toContain("console.log('Hello World');");
			expect(result).toContain(
				'new Sandbox({ target: document.getElementById("svelte-root") });'
			);
		});

		it("should handle null JavaScript", () => {
			const result = prepareSandboxSrcDoc(null, null);

			expect(result).not.toContain("new Sandbox");
			expect(result).not.toContain("/* JAVASCRIPT */");
		});

		it("should handle empty JavaScript string", () => {
			const result = prepareSandboxSrcDoc("", null);

			expect(result).not.toContain("new Sandbox");
			expect(result).not.toContain("/* JAVASCRIPT */");
		});

		it("should properly format JavaScript with newline before Sandbox instantiation", () => {
			const js = "const app = 'test';";
			const result = prepareSandboxSrcDoc(js, null);

			expect(result).toContain(
				"const app = 'test';\nnew Sandbox({ target: document.getElementById(\"svelte-root\") });"
			);
		});
	});

	describe("CSS injection", () => {
		it("should inject CSS code", () => {
			const css = "body { background: red; }";
			const result = prepareSandboxSrcDoc(null, css);

			expect(result).toContain("body { background: red; }");
			expect(result).not.toContain("/* CSS */");
		});

		it("should handle null CSS", () => {
			const result = prepareSandboxSrcDoc(null, null);

			expect(result).not.toContain("/* CSS */");
		});

		it("should handle complex CSS with media queries", () => {
			const css = `
				.container { display: flex; }
				@media (max-width: 768px) {
					.container { display: block; }
				}
			`;
			const result = prepareSandboxSrcDoc(null, css);

			expect(result).toContain("@media (max-width: 768px)");
			expect(result).toContain(".container { display: flex; }");
		});
	});

	describe("Error injection and HTML escaping", () => {
		it("should inject error message with proper escaping", () => {
			const error = "Error: <div> element not closed properly";
			const result = prepareSandboxSrcDoc(null, null, error);

			expect(result).toContain(
				"Compilation error: Error: &lt;div&gt; element not closed properly"
			);
			expect(result).not.toContain("<!-- ERROR -->");
		});

		it("should handle null error", () => {
			const result = prepareSandboxSrcDoc(null, null, null);

			expect(result).not.toContain("<!-- ERROR -->");
			expect(result).not.toContain("Compilation error:");
		});

		it("should handle undefined error", () => {
			const result = prepareSandboxSrcDoc(null, null, undefined);

			expect(result).not.toContain("<!-- ERROR -->");
			expect(result).not.toContain("Compilation error:");
		});

		it("should escape HTML characters in error messages", () => {
			const error = "Expected </div> but found <span>";
			const result = prepareSandboxSrcDoc(null, null, error);

			expect(result).toContain(
				"Compilation error: Expected &lt;/div&gt; but found &lt;span&gt;"
			);
			expect(result).not.toContain("Expected </div> but found <span>");
		});

		it("should handle complex error with multiple HTML tags", () => {
			const error = "Invalid HTML: <div><span>unclosed</div>";
			const result = prepareSandboxSrcDoc(null, null, error);

			expect(result).toContain(
				"Compilation error: Invalid HTML: &lt;div&gt;&lt;span&gt;unclosed&lt;/div&gt;"
			);
		});

		it("should handle error with quotes and special characters", () => {
			const error = 'Parse error at line 5: <div class="test">content</div>';
			const result = prepareSandboxSrcDoc(null, null, error);

			expect(result).toContain(
				'Compilation error: Parse error at line 5: &lt;div class="test"&gt;content&lt;/div&gt;'
			);
		});
	});

	describe("Template placeholders replacement", () => {
		it("should replace all placeholders correctly", () => {
			const js = "console.log('test');";
			const css = ".test { color: red; }";
			const error = "<div> not closed";

			const result = prepareSandboxSrcDoc(js, css, error);

			// Verify placeholders are replaced
			expect(result).not.toContain("/* JAVASCRIPT */");
			expect(result).not.toContain("/* CSS */");
			expect(result).not.toContain("<!-- ERROR -->");

			// Verify content is injected
			expect(result).toContain(js);
			expect(result).toContain(css);
			expect(result).toContain("&lt;div&gt; not closed");
		});

		it("should preserve sandbox template structure", () => {
			const result = prepareSandboxSrcDoc(null, null, null);

			// Check that key structural elements are preserved
			expect(result).toContain('script type="importmap"');
			expect(result).toContain("Content-Security-Policy");
			expect(result).toContain('id="svelte-root"');
			expect(result).toContain('class="error"');
		});
	});
});
