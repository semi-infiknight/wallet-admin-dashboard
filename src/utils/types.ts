export type ChainType = {
  name: string;
  chainId: number;
  nativeAsset: string;
  rpc: string;
  chainUri: string;
  explorerUrl: string;
  accentColor: string;
  isMainnet: boolean;
};

export type RewardType = {
  _id: string;
  name: string;
  description: string;
  isActive: boolean;
  expiry: number;
  links: any[];
  burnEXP: string;
  tokenAddress: string;
  tokenAmount: string;
  tokenDecimal: string;
  chain: string;
};

export type TaskType = {
  EXP: number;
  description: string;
  expiry: number;
  identifier: string;
  isActive: boolean;
  links: string[];
  name: string;
  _id: string;
};

export type TaskCardProps = {
  task: TaskType;
  refreshTasks: () => void;
};
