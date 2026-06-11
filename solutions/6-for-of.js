// BEGIN

export default function pick(object, props) {
	const result = {};
	if (!object || !Array.isArray(props)) return result;

	for (const key of props) {
		if (Object.hasOwn(object, key)) {
			result[key] = object[key];
		}
	}

	return result;
}

// END