import _ from 'lodash';

// BEGIN
export default function countWords(text) {
	if (!text) return {};

	const words = _.words(text) || [];
	const result = {};

	for (const w of words) {
		const key = w.toLowerCase();
		result[key] = (result[key] || 0) + 1;
	}

	return result;
}

// END