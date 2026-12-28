import { dataset, endpoint } from './_lib/api.js';

export default endpoint(() => dataset('muscles').body, { source: 'muscles' });
