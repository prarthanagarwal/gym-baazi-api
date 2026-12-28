import { dataset, endpoint } from './_lib/api.js';

export default endpoint(() => dataset('equipments').body, { source: 'equipments' });
