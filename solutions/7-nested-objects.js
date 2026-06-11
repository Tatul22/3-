// BEGIN

export default function get(object, keys) {
	if (!object || !Array.isArray(keys)) return null;

	let current = object;
	for (const key of keys) {
		if (current === null || typeof current !== 'object') return null;
		if (!Object.hasOwn(current, key)) return null;
		current = current[key];
	}

	return current;
}

// END