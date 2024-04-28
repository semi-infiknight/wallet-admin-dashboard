const chains = [
  {
    name: "Ethereum Mainnet",
    chainId: 1,
    nativeAsset: "ETH",
    rpc: "https://mainnet.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png",
    explorerUrl: "https://etherscan.io/",
    accentColor: "#828384",
    isMainnet: true
  },
  {
    name: "Polygon Mainnet",
    chainId: 137,
    nativeAsset: "MATIC",
    rpc: "https://polygon-mainnet.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/3890.png",
    explorerUrl: "https://polygonscan.com",
    accentColor: "#7342DC",
    isMainnet: true
  },
  {
    name: "Arbitrum One Mainnet",
    chainId: 42161,
    nativeAsset: "ETH",
    rpc: "https://rpc.ankr.com/arbitrum/248c5470b02742b543b7e8732daf515872c25f82c352598b4a154199f39a99b0",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/11841.png",
    explorerUrl: "https://arbiscan.io",
    accentColor: "#25A0EF",
    isMainnet: true
  },
  {
    name: "BSC Mainnet",
    chainId: 56,
    nativeAsset: "BNB",
    rpc: "https://rpc.ankr.com/bsc/248c5470b02742b543b7e8732daf515872c25f82c352598b4a154199f39a99b0",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png",
    explorerUrl: "https://bscscan.com",
    accentColor: "#F3BA2F",
    isMainnet: true
  },
  {
    name: "Optimism Mainnet",
    chainId: 10,
    nativeAsset: "ETH",
    rpc: "https://optimism-mainnet.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/11840.png",
    explorerUrl: "https://optimistic.etherscan.io",
    accentColor: "#FE0521",
    isMainnet: true
  },
  {
    name: "Avalanche Mainnet",
    chainId: 43114,
    nativeAsset: "AVAX",
    rpc: "https://avalanche-mainnet.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/5805.png",
    explorerUrl: "https://snowtrace.io",
    accentColor: "#E84141",
    isMainnet: true
  },
  {
    name: "Base Mainnet",
    chainId: 8453,
    nativeAsset: "ETH",
    rpc: "https://rpc.ankr.com/base/248c5470b02742b543b7e8732daf515872c25f82c352598b4a154199f39a99b0",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/27716.png",
    explorerUrl: "https://basescan.org",
    accentColor: "#0A54FF",
    isMainnet: true
  },
  {
    name: "Linea Mainnet",
    chainId: 59144,
    nativeAsset: "ETH",
    rpc: "https://linea-mainnet.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/27657.png",
    explorerUrl: "https://lineascan.build",
    accentColor: "#000000",
    isMainnet: true
  },
  {
    name: "Ethereum Sepolia",
    chainId: 11155111,
    nativeAsset: "ETH",
    rpc: "https://sepolia.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png",
    explorerUrl: "https://sepolia.etherscan.io",
    accentColor: "#828384",
    isMainnet: false
  },
  {
    name: "Polygon Amoy Testnet",
    chainId: 80002,
    nativeAsset: "MATIC",
    rpc: "https://polygon-amoy.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/3890.png",
    explorerUrl: "https://www.oklink.com/amoy",
    accentColor: "#7342DC",
    isMainnet: false
  },
  {
    name: "BSC Testnet",
    chainId: 97,
    nativeAsset: "BNB",
    rpc: "https://rpc.ankr.com/bsc_testnet_chapel/248c5470b02742b543b7e8732daf515872c25f82c352598b4a154199f39a99b0",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png",
    explorerUrl: "https://testnet.bscscan.com",
    accentColor: "#f3ba2f",
    isMainnet: false
  },
  {
    name: "Optimism Sepolia Testnet",
    chainId: 11155420,
    nativeAsset: "ETH",
    rpc: "https://optimism-sepolia.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/11840.png",
    explorerUrl: "https://sepolia-optimism.etherscan.io/",
    accentColor: "#FE0521",
    isMainnet: false
  },
  {
    name: "Avalanche Testnet",
    chainId: 43113,
    nativeAsset: "AVAX",
    rpc: "https://avalanche-fuji.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/5805.png",
    explorerUrl: "https://testnet.avascan.info/blockchain/c",
    accentColor: "#E84141",
    isMainnet: false
  },
  {
    name: "Arbitrum Sepolia",
    chainId: 421614,
    nativeAsset: "ETH",
    rpc: "https://arbitrum-sepolia.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/11841.png",
    explorerUrl: "https://sepolia.arbiscan.io/",
    accentColor: "#25A0EF",
    isMainnet: false
  },
  {
    name: "Base Sepolia",
    chainId: 84532,
    nativeAsset: "ETH",
    rpc: "https://rpc.ankr.com/base_sepolia/248c5470b02742b543b7e8732daf515872c25f82c352598b4a154199f39a99b0",
    chainUri: "https://s2.coinmarketcap.com/static/img/coins/64x64/27716.png",
    explorerUrl: "https://sepolia.basescan.org/",
    accentColor: "#0A54FF",
    isMainnet: false
  },
  {
    name: "Blast Sepolia Testnet",
    chainId: 168587773,
    nativeAsset: "ETH",
    rpc: "https://blast-sepolia.infura.io/v3/956551d130204ce8b7fb6b2a1919ac22",
    chainUri: "https://cms-cdn.avascan.com/cms2/blast.dead36673539.png",
    explorerUrl: "https://testnet.blastscan.io",
    accentColor: "#FAFD2DCC",
    isMainnet: false
  }
]

export default chains;