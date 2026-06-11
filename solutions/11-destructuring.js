// BEGIN

export default function getSortedNames(users) {
	if (!Array.isArray(users)) return [];
	const names = users.map(({ name }) => name);
	return names.sort();
}

// END