import _ from 'lodash';

// BEGIN
export default function normalize(lesson) {
  if (!lesson || typeof lesson !== 'object') return;

  if (Object.hasOwn(lesson, 'name') && typeof lesson.name === 'string') {
    lesson.name = _.capitalize(lesson.name.toLowerCase());
  }

  if (Object.hasOwn(lesson, 'description') && typeof lesson.description === 'string') {
    lesson.description = lesson.description.toLowerCase();
  }
}

// END