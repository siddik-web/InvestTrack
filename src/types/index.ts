export type InvestmentType = 'Stock' | 'FDR' | 'DPS' | 'Sanchaypatra' | 'MutualFund' | 'Cash';

export interface BaseInvestment {
    id: string;
    type: InvestmentType;
    name?: string; // Optional common name field
}

export interface Stock extends BaseInvestment {
    type: 'Stock';
    symbol: string;
    quantity: number;
    avgPrice: number;
    currentPrice: number;
    sector?: string;
}

export interface FDR extends BaseInvestment {
    type: 'FDR';
    bankName: string;
    amount: number;
    rate: number;
    maturityDate: string;
    status: 'Active' | 'Matured';
}

export interface DPS extends BaseInvestment {
    type: 'DPS';
    bankName: string;
    monthlyAmount: number;
    accumulatedAmount: number;
    rate: number;
    maturityDate: string;
}

export interface Sanchaypatra extends BaseInvestment {
    type: 'Sanchaypatra';
    name: string;
    amount: number;
    issueDate: string;
    maturityDate: string;
    profitRate: number;
}

export interface MutualFund extends BaseInvestment {
    type: 'MutualFund';
    fundName: string;
    units: number;
    nav: number;
    purchaseDate: string;
}

export interface Cash extends BaseInvestment {
    type: 'Cash';
    currency: string;
    amount: number;
    location: string;
}

export interface NetWorthSnapshot {
    date: string;
    netWorth: number;
}

export type InvestmentItem = Stock | FDR | DPS | Sanchaypatra | MutualFund | Cash;

export interface AppState {
    stocks: Stock[];
    fdrs: FDR[];
    dps: DPS[];
    sanchaypatras: Sanchaypatra[];
    mutualFunds: MutualFund[];
    cash: Cash[];
    history: NetWorthSnapshot[];
}
