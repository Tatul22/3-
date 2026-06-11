// BEGIN

export default function getDomainInfo(input) {
	let scheme = 'http';
	let name = input;

	if (typeof input !== 'string') {
		return { scheme, name: '' };
	}

	if (input.startsWith('http://')) {
		scheme = 'http';
		name = input.replace(/^http:\/\//, '');
	} else if (input.startsWith('https://')) {
		scheme = 'https';
		name = input.replace(/^https:\/\//, '');
	}

	name = name.replace(/\/$/, '');

	return { scheme, name };
}

// END