/**
 * Định nghĩa Data Models cho nhóm Tài khoản & Ngân hàng Affiliate
 * - GET /affiliate/me (AffiliateProfileController_me)
 * - GET /affiliate/banks (AffiliateKycController_listBanks)
 */

export type AffiliateAccountData = {
  id?: string;
  accountVersion?: number;
  status?: string;
  phoneNumber?: string;
  email?: string;
  fullName?: string;
  [key: string]: unknown;
};

export type AffiliateMeResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateAccountData;
};

export type AffiliateBankItem = {
  code?: string;
  shortName?: string;
  name?: string;
  [key: string]: unknown;
};

export type AffiliateBanksResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateBankItem[] | { items?: AffiliateBankItem[]; [key: string]: unknown };
};

