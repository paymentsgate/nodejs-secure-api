import { ApiClient } from '@paymentsgate/nodejs-secure-api';
import { Config } from './constant';

(async () => {
  const client = new ApiClient(Config);

  try {
    const result = await client.getAssets();
    console.log(result);
  } catch (e) {
    console.log(e);
  }
})();
