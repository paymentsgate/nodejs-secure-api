import { ApiClient } from '@paymentsgate/nodejs-secure-api';
import { Config } from './constant';

(async () => {
  const client = new ApiClient(Config);

  try {
    console.log(await client.getInvoiceCredentials('f45758c8-f9de-4b3b-b18f-ea4702f85271'));
  } catch (e) {
    console.log(e);
  }
})();
