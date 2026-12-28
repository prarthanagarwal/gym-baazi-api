import { dataset, endpoint } from './_lib/api.js';

// The app calls this at launch to decide whether its saved catalog is out of date.
const loadedAt = new Date().toISOString();

export default endpoint(() => {
    const { body, hash } = dataset('exercises');
    return {
        success: true,
        version: hash,
        // App versions up to 1.9.7 fail to decode the response without this field.
        lastModified: loadedAt,
        totalExercises: body.data.length
    };
}, { maxAge: 60 });
