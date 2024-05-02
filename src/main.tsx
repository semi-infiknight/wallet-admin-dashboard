import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

import { createWeb3Modal } from "@web3modal/wagmi/react";
import { defaultWagmiConfig } from "@web3modal/wagmi/react/config";

import { Config, WagmiProvider } from "wagmi";
import {
  mainnet,
  polygon,
  arbitrum,
  bsc,
  optimism,
  avalanche,
  base,
  linea,
  sepolia,
  bscTestnet,
  optimismSepolia,
  avalancheFuji,
  arbitrumSepolia,
  baseSepolia,
} from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/index.tsx";

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Get projectId at https://cloud.walletconnect.com
const projectId = "62e016639068d93c480f1bff1222b935";

// 2. Create wagmiConfig
const metadata = {
  name: "Web3Modal",
  description: "Web3Modal Example",
  url: "https://web3modal.com", // origin must match your domain & subdomain
  icons: ["https://avatars.githubusercontent.com/u/37784886"],
};

const chains = [
  mainnet,
  polygon,
  arbitrum,
  bsc,
  optimism,
  avalanche,
  base,
  linea,
  sepolia,
  bscTestnet,
  optimismSepolia,
  avalancheFuji,
  arbitrumSepolia,
  baseSepolia,
] as const;

// eslint-disable-next-line import/prefer-default-export
export const config: Config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
});

// 3. Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  allowUnsupportedChain: true,
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
          <Toaster />
        </BrowserRouter>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
);
