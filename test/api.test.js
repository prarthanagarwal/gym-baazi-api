import assert from 'node:assert/strict';
import { test } from 'node:test';

const routes = Object.fromEntries(await Promise.all(Object.entries({
    exercises: '../api/exercises.js',
    exercise: '../api/exercises/[id].js',
    body: '../api/exercises/body/[body].js',
    muscle: '../api/exercises/muscle/[muscle].js',
    equipment: '../api/exercises/equipment/[equipment].js',
    muscles: '../api/muscles.js',
    version: '../api/version.js',
    health: '../api/health.js'
}).map(async ([name, file]) => [name, (await import(file)).default])));

function call(route, query = {}, { method = 'GET', headers = {} } = {}) {
    const res = {
        headers: {},
        setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
        status(code) { this.code = code; return this; },
        json(body) { this.body = JSON.parse(JSON.stringify(body)); return this; },
        end() { return this; }
    };
    routes[route]({ method, headers, query }, res);
    return res;
}

test('pages through exercises', () => {
    const first = call('exercises', { limit: '2' });
    const second = call('exercises', { limit: '2', offset: '2' });
    assert.equal(first.code, 200);
    assert.equal(first.body.count, 2);
    assert.equal(first.body.metadata.nextPage, 2);
    assert.equal(second.body.metadata.previousPage, 1);
    assert.notEqual(first.body.data[0].exerciseId, second.body.data[0].exerciseId);
});

test('clamps numbers that are out of range', () => {
    assert.equal(call('exercises', { limit: '5000' }).body.limit, 100);
    assert.equal(call('exercises', { limit: '0' }).body.limit, 1);
    for (const [route, query] of [['exercises', {}], ['body', { body: 'back' }], ['muscle', { muscle: 'lats' }]]) {
        const res = call(route, { ...query, offset: '-5' });
        assert.equal(res.body.offset, 0, route);
        assert.equal(res.body.count, 25, route);
    }
});

test('refuses input that is not a number or is too long, without caching the error', () => {
    const bad = [
        ['exercises', { limit: 'abc' }],
        ['exercises', { offset: '1e9' }],
        ['exercises', { search: ['a', 'b'] }],
        ['exercises', { search: 'x'.repeat(101) }],
        ['body', { body: ['back', 'chest'] }],
        ['equipment', { equipment: ' ' }]
    ];
    for (const [route, query] of bad) {
        const res = call(route, query);
        assert.equal(res.code, 400, JSON.stringify(query));
        assert.equal(res.headers['cache-control'], 'no-store');
    }
});

test('searches by name, forgiving a typo', () => {
    assert.match(call('exercises', { search: 'bench pres' }).body.data[0].name, /bench press/);
});

test('filters ignore case', () => {
    const { body } = call('body', { body: 'BACK' });
    assert.ok(body.total > 0);
    assert.ok(body.data.every((exercise) => exercise.bodyParts.includes('back')));
});

test('finds one exercise, and does not cache a missing one', () => {
    const { exerciseId } = call('exercises', { limit: '1' }).body.data[0];
    assert.equal(call('exercise', { id: exerciseId }).body.data.exerciseId, exerciseId);
    const missing = call('exercise', { id: 'nope' });
    assert.equal(missing.code, 404);
    assert.equal(missing.headers['cache-control'], 'no-store');
});

test('answers 304 when the client already has the data', () => {
    const { etag } = call('exercises').headers;
    assert.equal(call('exercises', {}, { headers: { 'if-none-match': `W/${etag}` } }).code, 304);
});

test('only reads', () => {
    const res = call('muscles', {}, { method: 'POST' });
    assert.equal(res.code, 405);
    assert.equal(res.headers.allow, 'GET, HEAD, OPTIONS');
});

test('health is never cached', () => {
    assert.equal(call('health').headers['cache-control'], 'no-store');
});

test('version has every field the released app decodes', () => {
    const { body } = call('version');
    assert.equal(body.success, true);
    assert.match(body.version, /^[0-9a-f]{32}$/);
    assert.equal(typeof body.lastModified, 'string');
    assert.equal(body.totalExercises, call('exercises').body.total);
});
