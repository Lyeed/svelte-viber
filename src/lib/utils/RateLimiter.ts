interface RateLimitEntry {
	count: number;
	resetTime: number;
}

export class RateLimiter {
	private rateLimitMap = new Map<string, RateLimitEntry>();
	private readonly limit: number;
	private readonly windowMs: number;

	constructor(limit: number, windowMs: number) {
		this.limit = limit;
		this.windowMs = windowMs;
	}

	check(identifier: string): boolean {
		const now = Date.now();
		const userLimit = this.rateLimitMap.get(identifier);

		if (!userLimit || now > userLimit.resetTime) {
			this.rateLimitMap.set(identifier, { count: 1, resetTime: now + this.windowMs });
			return true;
		}

		if (userLimit.count >= this.limit) {
			return false;
		}

		userLimit.count++;
		return true;
	}

	reset(identifier?: string): void {
		if (identifier) {
			this.rateLimitMap.delete(identifier);
		} else {
			this.rateLimitMap.clear();
		}
	}

	getStatus(identifier: string) {
		const entry = this.rateLimitMap.get(identifier);
		if (!entry) {
			return { count: 0, remaining: this.limit, resetTime: null };
		}

		return {
			count: entry.count,
			remaining: Math.max(0, this.limit - entry.count),
			resetTime: entry.resetTime
		};
	}
}
