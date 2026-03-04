import { ApiClient } from '@paymentsgate/nodejs-secure-api';
import { Config } from './constant';

(async () => {
  const client = new ApiClient(Config);

  try {
    const result = await client.quote({
      currency_from: 'RUB',
      currency_to: 'EUR',
      amount: 5.2,
    });
    console.log(result);
  } catch (e) {
    console.log(e);
  }
})();
