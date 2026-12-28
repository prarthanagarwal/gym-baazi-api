import { dataset, endpoint } from './_lib/api.js';

export default endpoint(() => dataset('bodyparts').body, { source: 'bodyparts' });
