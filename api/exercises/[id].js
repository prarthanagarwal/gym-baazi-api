import { dataset, endpoint, RequestError, text } from '../_lib/api.js';

export default endpoint(({ id }) => {
    const wanted = text(id, 'id');
    const data = dataset('exercises').body.data.find((exercise) => exercise.exerciseId === wanted);
    if (!data) throw new RequestError(404, 'Exercise not found');
    return { success: true, data };
}, { source: 'exercises' });
