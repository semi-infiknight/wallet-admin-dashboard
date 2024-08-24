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

export type TokenRewardType = {
  rewardType: "TOKENREWARD";
  tokenDetails: {
    chainID: number;
    chainName: string;
    tokenAddress: string;
    tokenAmount: number;
    tokenDecimal: number;
    tokenImageUrl: string;
    tokenName: string;
    tokenSymbol: string;
  };
};

export type MultiplierRewardType = {
  rewardType: "MULTIPLIEREWARD";
  multiplierDetails: {
    amount: number;
    multiplier: string;
    multiplierDescription: string;
    multiplierImageUrl: string;
  };
};

export type UserRewardType = TokenRewardType | MultiplierRewardType;

export type SocialsType = {
  discord: string | null;
  telegram: string | null;
  twitter: string | null;
  website: string | null;
};

export type RewardType = {
  burnEXP: number;
  description: string;
  expiry: number;
  identifier: string;
  isActive: boolean;
  links: string[];
  logoUrl: string | null;
  name: string;
  rewardCardType: string;
  rewards: UserRewardType[];
  socials: SocialsType;
  _id?: string;
  createdAt?: number;
  updatedAt?: number;
  __v?: number;
};

export type TaskType = {
  EXP: number;
  description: string;
  expiry: number;
  identifier: string;
  isActive: boolean;
  links: string[];
  name: string;
  _id?: string;
  createdAt?: number;
  updatedAt?: number;
  __v?: number;
};

export type TaskCardProps = {
  task: TaskType;
  refreshTasks: () => void;
};

export type TokenDetails = {
  chainID: number;
  chainName: string;
  tokenAddress: string;
  tokenAmount: number;
  tokenDecimal: number;
  tokenImageUrl: string;
  tokenName: string;
  tokenSymbol: string;
};

export type PartnershipRewardCardProps = {
  reward: RewardType;
  refreshRewards: () => void;
};

export type InternalRewardCardProps = {
  reward: RewardType;
  refreshRewards: () => void;
};

export type TokenRewardProps = {
  reward: TokenRewardType;
  isEditing: boolean;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export type MultiplierRewardProps = {
  multiplierDetails: MultiplierRewardType;
  isEditing: boolean;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
