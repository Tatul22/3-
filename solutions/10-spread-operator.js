// BEGIN

export default function make(name, props = {}) {
	const defaults = {
		state: 'moderating',
		createdAt: Date.now(),
	};

	return { name, ...defaults, ...props };
}

// END