export type AlertStatus = "SUCCESS" | "EXECUTED" | "BLOCKED" | "CONFIRMED";
export type AlertType = "RULE_TRIGGERED" | "WHALE_DETECTED" | "SECURITY_ALERT" | "WITHDRAWAL" | "TAKE_PROFIT";

export interface Token {
  name: string;
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
  icon: string;
  isActiveNode?: boolean;
}

export interface Rule {
  id: string;
  active: boolean;
  token: {
    name: string;
    symbol: string;
    icon: string;
    strategy: string;
    strategyColor: string;
  };
  condition: {
    label: string;
    text: string;
    icon?: any;
  };
  action: {
    label: string;
    text: string;
    amount?: string;
    asset?: string;
    route?: string;
    icon?: any;
  };
  lastTriggered: string;
  metrics: {
    count: string;
  };
}

export interface Activity {
  status: string;
  time: string;
  message: string;
  type: "cyan" | "purple" | "red" | "muted";
  icon?: any;
}
