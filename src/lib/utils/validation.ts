export const validateFormString = (value: FormDataEntryValue | null, fieldName: string): string => {
	if (!value) {
		throw new Error(`${fieldName} is required`);
	}
	if (typeof value !== "string") {
		throw new Error(`${fieldName} must be a string`);
	}
	return value;
};

export const validateApiKey = (key: string): boolean => {
	return key.startsWith("sk-");
};

export const validateLength = (value: string, min: number, max: number, fieldName: string) => {
	const errors: string[] = [];
	if (value.length < min) {
		errors.push(`${fieldName} must be at least ${min} characters long`);
	}
	if (value.length > max) {
		errors.push(`${fieldName} must be less than ${max} characters`);
	}
	return { valid: errors.length === 0, errors };
};
