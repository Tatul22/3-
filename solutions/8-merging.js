import _ from 'lodash';

// BEGIN
export default function fill(target, keys, data) {
	if (!target || !data) return target;

	if (!Array.isArray(keys) || keys.length === 0) {
		for (const k of Object.keys(data)) {
			target[k] = data[k];
		}
		return target;
	}

	for (const k of keys) {
		if (Object.hasOwn(data, k)) {
			target[k] = data[k];
		}
	}

	return target;
}

// END