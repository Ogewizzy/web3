// src/App.js
import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css"; // ✅ external CSS only

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not detected. Please install it!");
      return;
    }
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const addr = accounts[0];
      setAccount(addr);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const bal = await provider.getBalance(addr);
      setBalance(ethers.formatEther(bal));
    } catch (err) {
      console.error("connect error:", err);
    }
  };

  return (
    <div className="app-body">
      <div className="card" role="main" aria-live="polite">
        <h1 className="title">🚀 Web3 Wallet Connect</h1>
        <div className="subtitle">
          Click the button to open your wallet and connect.
        </div>

        {account ? (
          <div className="details">
            <p>
              <strong>✅ Account: </strong>
              <span className="typing glow">{account}</span>
            </p>
            <p>
              <strong>💰 Balance:</strong> {balance ?? "—"} ETH
            </p>
          </div>
        ) : (
          <button className="connect-btn" onClick={connectWallet}>
            Connect Wallet
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
