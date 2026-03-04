import {
  AuthenticationRealms,
  BankPaymentSystems,
  BankType,
  CancellationReason,
  CredentialsTypes,
  Currencies,
  CurrencyTypes,
  DeepLinkDevices,
  DeepLinkType,
  EELQRBankALias,
  WidgetVersion,
  FeesStrategy,
  InvoiceDirection,
  InvoiceTypes,
  Languages,
  Statuses,
  TTLUnits,
} from './enums';

export type EntityWithId = {
  _id: string;
};

// Requests & responses
export type ErrorResponseType = {
  error: string;
  message: string;
  details?: {};
  statusCode?: number;
};

export type AccessTokenResponseDTO = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
};

export type AccessTokenRequestDTO = {
  account_id: string;
  public_key: string;
};

export type RecipientCredentialsDTO = {
  account_number: string;
  account_owner?: string;
  account_iban?: string;
  account_swift?: string;
  account_phone?: string;
  account_bic?: string;
  account_ewallet_name?: string;
  account_email?: string;
  account_bank_id?: string;
  account_internal_client_number?: string;
  short_account_number?: string;
  account_qr_url?: string;
  type: keyof typeof CredentialsTypes;
};

export type AssetsAccountDTO = {
  currency: CurrencyDTO;
  total: number;
  pending: number;
  pendingIn: number;
  available: number;
};

export type AssetsDTO = {
  assets: AssetsAccountDTO[];
};

export type DepositAddressDTO = {
  currency: CurrencyDTO;
  address: string;
  expiredAt: string;
};

export type CreatePayInDTO = {
  amount: number;
  currency: keyof typeof Currencies;
  country?: string;
  invoiceId?: string;
  clientId?: string;
  type: keyof typeof InvoiceTypes;
  bankId?: string;
  trusted?: boolean;
  successUrl?: string;
  failUrl?: string;
  backUrl?: string;
  clientCard?: string;
  clientName?: string;
  fingerprint?: {
    // TODO nested check
    fingerprint: string;
    ip: string;
    country: string;
    city: string;
    state: string;
    zip: string;
    browser?: {
      acceptHeader: string;
      colorDepth: number;
      language: string;
      screenHeight: number;
      screenWidth: number;
      timezone: string;
      userAgent: string;
      javaEnabled: boolean;
      windowHeight: number;
      windowWidth: number;
    };
  };
  lang?: keyof typeof Languages;
  sync?: true;
  multiWidgetOptions?: {
    offerAmount?: boolean;
    elqrBanks?: EELQRBankALias[];
  };
  theme?: string;
  clientCredentials?: {
    card?: {
      cardNumber: string;
      cvv: string;
      expMonth: string;
      expYear: string;
      holderName: string;
    };
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      state?: string;
      zip?: string;
      country?: string;
    };
    firstName: string;
    lastName: string;
    phone?: string;
    email?: string;
  };
  hostToHost?: boolean;
  version?: WidgetVersion;
  description?: string;
  credentials?: {
    ownerName: string;
    address: string;
    city: string;
    state: string;
    phone: string;
  };
};

export type CreatePayInResponseDTO = {
  id: string;
  status: keyof typeof Statuses;
  type: keyof typeof InvoiceTypes;
  url: string;
  deeplink?: string;
  m10?: string;
  cardholder?: string;
  account?: string;
  bankId?: string;
  accountSubType?: string;
  deepLinkInfo?: {
    urls: {
      subtype: DeepLinkType;
      device: DeepLinkDevices;
      path: string;
      description: string;
    }[];
    country?: string;
  };
};

export type CreatePayOutDTO = {
  currency?: keyof typeof Currencies;
  currencyTo: keyof typeof Currencies;
  amount: number;
  invoiceId: string;
  clientId?: string;
  ttl?: number;
  ttl_unit?: keyof typeof TTLUnits;
  finalAmount?: number;
  sender_name?: string;
  baseCurrency: keyof typeof CurrencyTypes;
  feesStrategy: keyof typeof FeesStrategy;
  recipient: RecipientCredentialsDTO; //
  quoteId?: GetQuoteResponseDTO['id'];
  src_amount?: number;
  sender_personal?: {
    name?: string;
    birthday?: string;
    phone?: string;
    passport?: string;
  };
  fiatLiquidity?: boolean;
  refundAvailable?: boolean;
  type?: keyof typeof InvoiceTypes;
  qrBase64String?: string;
};

export type CreatePayOutResponseDTO = {
  id: string;
  status: keyof typeof Statuses;
};

export type CreateTlvDTO = {
  quoteId?: string;
  invoiceId?: string;
  clientId?: string;
  amount?: number;
  personal?: {
    name?: string;
    birthday?: string;
    phone?: string;
    passport?: string;
  };
};

export type CreateTlvResponseDTO = {
  id: string;
  status: keyof typeof Statuses;
};

export type GetQuoteDTO = {
  currencyFrom: keyof typeof Currencies;
  currencyTo: keyof typeof Currencies;
  amount: number;
};

export type QuoteEntity = {
  currencyFrom: keyof typeof Currencies;
  currencyTo: keyof typeof Currencies;
  pair: string;
  rate: number;
};

export type GetQuoteResponseDTO = {
  id: string;
  finalAmount: number;
  direction: 'C2F' | 'F2C';
  fullRate: number;
  fullRateReverse: number;
  fees: number;
  fees_percent: number;
  quotes: QuoteEntity[];
};

export type DepositAddressResponseDTO = {
  currency: CurrencyDTO;
  address: string;
  expiredAt: Date;
};

// entities
export type CurrencyDTO = EntityWithId & {
  type: keyof typeof CurrencyTypes;
  code: keyof typeof Currencies;
  symbol: string;
  label: string;
  decimal: number;
  countryCode?: string;
  countryName?: string;
};

export type BankDTO = EntityWithId & {
  name: string;
  title?: string;
  title_en?: string;
  alias?: string;
  logo: {
    short: string;
    full: string;
    alt1?: string;
    alt2?: string;
  };
  currency: keyof typeof Currencies;
  currencyId: string;
  type: BankType; //  default: bank
  supportedPaymentSystems: BankPaymentSystems[];
  country: string;
  automationAvailable?: boolean; //  c2c
  enabled: boolean;
  isTopBank: boolean;
  tagColor: string; // color, example: '#ffffff',
  fpsId?: string;
  tid?: string;
  url?: string;
  textColor?: string; // example: '#ffffff'
};

export type InvoiceDTO = EntityWithId & {
  merchantId: string;
  orderId: string;
  projectId: string;
  currencyFrom: CurrencyDTO;
  currencyTo: CurrencyDTO;
  exchangePair: string;
  direction: InvoiceDirection;
  amount: number;
  status: {
    name: Statuses;
    createdAt: Date;
    updatedAt: Date;
  };
  receiptUrls: string[];
  amounts: {
    crypto: number;
    fiat: number;
    fiat_net: number;
  };
  metadata: {
    invoiceId?: string;
    clientId?: string;
    fiatAmount?: string;
  };
  createdAt: Date;
  updatedAt: Date;
  expiredAt: Date;
  reason?: keyof typeof CancellationReason;
};

// Additional schemas
export type AccountCredentialsFileScheme = {
  account_id: string;
  merchant_id: string;
  project_id: string;
  private_key: string;
  public_key: string;
  realm: AuthenticationRealms | '';
};

export type ApiClientConfigEndpoint = {
  endpoint: string;
};

export type ApiClientConfigFromFile = ApiClientConfigEndpoint & {
  filepath: string;
};

export type ApiClientConfigFromKeys = ApiClientConfigEndpoint & {
  accountId: string;
  publicKey: string;
  privateKey: string;
};

export type ApiClientConfig = ApiClientConfigFromKeys & {
  projectId?: string;
  merchantId?: string;
};

export type BanksRequestDto = {
  search?: string;
  tag?: keyof typeof InvoiceTypes;
};

export type BanksResponseDTO = {
  rows: BankDTO[];
};

export type InvoiceCredentialsDTO = RecipientCredentialsDTO & {
  currency: CurrencyDTO;
  bank: BankDTO;
};

export type GetQuoteNewDTO = {
  currency_from: string;
  currency_to: string;
  amount: number;
  subtype?: keyof typeof InvoiceTypes;
  currency_original?: string;
  src_amount?: number;
};

export type QuoteV2DTO = {
  currencyFrom: string;
  currencyTo: string;
  pair: string;
  rate: number;
};

export type GetQuoteNewResponseDTO = {
  id: string;
  finalAmount: number;
  direction: InvoiceDirection;
  fullRate: number;
  fullRateReverse: number;
  fees: number;
  fees_percent: number;
  quotes: QuoteV2DTO[];
  expiredAt?: string;
};

export type GetQuoteTlvDTO = {
  data: string;
  country?: string;
};

export type TLVExtendedInfo = {
  merchant?: string;
  logo?: string;
  city?: string;
  merchantId?: string;
  zip?: string;
  qrRefId?: string;
  invoiceId?: string;
  merchantBank?: string;
  merchantIban?: string;
  merchantBankLogo?: string;
};

export type GetQuoteTlvResponseDTO = {
  _id: string;
  currencyCode: keyof typeof Currencies;
  amount: number;
  amountCrypto: number;
  feeInCrypto: number;
  feePercent: number;
  qrVersion: number;
  transactionCreatedAt?: Date;
  transactionExpiredAt?: Date;
  rate: number;
  tlv?: TLVExtendedInfo;
};
