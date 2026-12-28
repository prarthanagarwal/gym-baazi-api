import Fuse from 'fuse.js';
import { dataset, endpoint, page, text } from './_lib/api.js';

let fuse = null;

function search(exercises, query) {
    fuse ??= new Fuse(exercises, {
        keys: [
            { name: 'name', weight: 0.5 },
            { name: 'targetMuscles', weight: 0.2 },
            { name: 'bodyParts', weight: 0.15 },
            { name: 'equipments', weight: 0.1 },
            { name: 'secondaryMuscles', weight: 0.05 }
        ],
        threshold: 0.4, // 0 is an exact match, 1 matches anything
        ignoreLocation: true,
        findAllMatches: true, // same results, but skips a scan that makes long searches 4 times slower
        minMatchCharLength: 2
    });
    return fuse.search(query).map((result) => result.item);
}

export default endpoint((query) => {
    const exercises = dataset('exercises').body.data;
    const searchQuery = text(query.search, 'search');
    const result = page(searchQuery ? search(exercises, searchQuery) : exercises, query);
    const { total, offset, limit } = result;

    return {
        success: true,
        ...result,
        metadata: {
            totalExercises: total,
            totalPages: Math.ceil(total / limit),
            currentPage: Math.floor(offset / limit) + 1,
            previousPage: offset > 0 ? Math.max(1, Math.floor(offset / limit)) : null,
            nextPage: offset + limit < total ? Math.floor((offset + limit) / limit) + 1 : null
        },
        ...(searchQuery && { searchQuery })
    };
}, { source: 'exercises' });
