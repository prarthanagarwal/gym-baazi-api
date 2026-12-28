import { endpoint } from './_lib/api.js';

export default endpoint(() => ({ status: 'ok', timestamp: new Date().toISOString() }), { maxAge: 0 });
