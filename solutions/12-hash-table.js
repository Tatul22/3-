import crc32 from 'crc-32';

// BEGIN
export function make() {
	return [];
}

function hashKey(key) {
	return (crc32.str(String(key)) >>> 0);
}

export function set(map, key, value) {
	const idx = hashKey(key);
	const entry = map[idx];
	if (entry === undefined) {
		map[idx] = [key, value];
		return true;
	}

	// collision with different key
	if (entry[0] !== key) return false;

	// same key — update
	map[idx][1] = value;
	return true;
}

export function get(map, key, defaultValue = null) {
	const idx = hashKey(key);
	const entry = map[idx];
	if (entry === undefined) return defaultValue;
	if (entry[0] !== key) return defaultValue;
	return entry[1];
}

// END