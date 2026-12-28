import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

// Whole paths on purpose: Vercel reads them to decide which data files ship with a function.
const files = {
    exercises: () => path.join(process.cwd(), 'exercisedb_data', 'all_exercises_api.json'),
    muscles: () => path.join(process.cwd(), 'exercisedb_data', 'muscles_api.json'),
    bodyparts: () => path.join(process.cwd(), 'exercisedb_data', 'bodyparts_api.json'),
    equipments: () => path.join(process.cwd(), 'exercisedb_data', 'equipments_api.json')
};
const loaded = new Map();

/** A data file, read and hashed once per server instance. Throws when missing, and never caches a failure. */
export function dataset(name) {
    if (!loaded.has(name)) {
        const text = fs.readFileSync(files[name](), 'utf8');
        const hash = crypto.createHash('md5').update(text).digest('hex');
        loaded.set(name, { body: JSON.parse(text), hash });
    }
    return loaded.get(name);
}

export class RequestError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

/** One text parameter. `?search=a&search=b` arrives as an array, which no endpoint accepts. */
export function text(value, name, maxLength = 100) {
    if (value === undefined) return '';
    if (typeof value !== 'string' || value.length > maxLength) {
        throw new RequestError(400, `${name} must be one value of at most ${maxLength} characters`);
    }
    return value.trim();
}

function integer(value, name, fallback, min, max) {
    if (value === undefined) return fallback;
    if (typeof value !== 'string' || !/^-?\d{1,9}$/.test(value)) {
        throw new RequestError(400, `${name} must be a whole number`);
    }
    return Math.min(Math.max(Number(value), min), max);
}

export function page(items, { offset, limit }) {
    const start = integer(offset, 'offset', 0, 0, Number.MAX_SAFE_INTEGER);
    const pageSize = integer(limit, 'limit', 25, 1, 100);
    const data = items.slice(start, start + pageSize);
    return { count: data.length, total: items.length, offset: start, limit: pageSize, data };
}

/**
 * Wraps a read-only endpoint with everything they share: CORS, methods, caching and errors.
 * `run(query)` returns the body, or throws a RequestError. Errors are never cached.
 */
export function endpoint(run, { maxAge = 300, source } = {}) {
    return function handler(req, res) {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
        res.setHeader('Cache-Control', 'no-store');

        if (req.method === 'OPTIONS') return res.status(204).end();
        if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.setHeader('Allow', 'GET, HEAD, OPTIONS');
            return res.status(405).json({ success: false, error: 'Method not allowed' });
        }

        try {
            const body = run(req.query);
            if (maxAge > 0) {
                const cacheControl = `public, max-age=${maxAge}, stale-while-revalidate=${maxAge * 10}`;
                res.setHeader('Cache-Control', cacheControl);
                res.setHeader('CDN-Cache-Control', cacheControl);
            }
            if (source) {
                const etag = `"${dataset(source).hash}"`;
                res.setHeader('ETag', etag);
                if (req.headers['if-none-match']?.replace(/^W\//, '') === etag) return res.status(304).end();
            }
            return res.status(200).json(body);
        } catch (error) {
            if (error instanceof RequestError) {
                return res.status(error.status).json({ success: false, error: error.message });
            }
            console.error(error);
            return res.status(500).json({ success: false, error: 'Internal server error' });
        }
    };
}

/** Exercises where any of `fields` contains the value in the route, for example /exercises/body/back. */
export function exercisesBy(param, label, fields) {
    return endpoint((query) => {
        const value = text(query[param], label);
        if (!value) throw new RequestError(400, `${label} is required`);
        const wanted = value.toLowerCase();
        const matches = dataset('exercises').body.data.filter((exercise) =>
            fields.some((field) => exercise[field].some((item) => item.toLowerCase() === wanted))
        );
        return { success: true, [label]: value, ...page(matches, query) };
    }, { source: 'exercises' });
}
