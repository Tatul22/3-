// BEGIN

export default function isEqualByData(a, b) {
	if (!a || !b) return false;
	return a.name === b.name && a.state === b.state && a.website === b.website;
}

// END