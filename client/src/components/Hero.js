import React from "react";
import Stats from "./Stats";

const Hero = ({ setView, campaigns, account }) => {
  return (
    <div style={styles.heroContainer}>
      {/* Dynamic Badge based on Network/Account Status */}
      <div className="badge" style={styles.badge}>
        {account ? "🟢 Network: Hardhat Localhost" : "⚡ Powered by Ethereum Blockchain"}
      </div>
      
      <h1 style={styles.title}>
        Fund the Future, <span className="text-gradient">On-Chain</span>
      </h1>
      
      <p style={styles.subtitle}>
        The decentralized crowdfunding platform where creators and backers 
        connect directly through the power of Ethereum smart contracts. 
        No middlemen, full transparency.
      </p>

      <div style={styles.buttonGroup}>
        <button 
          className="btn-primary" 
          style={styles.mainBtn} 
          onClick={() => setView("explore")}
        >
          Explore Campaigns →
        </button>
        
        {/* Conditional Logic: If not connected, show Connect button logic; 
            If connected, show Create Campaign logic */}
        {!account ? (
          <button className="btn-outline" style={styles.outlineBtn}>
            Connect Wallet to Start
          </button>
        ) : (
          <button 
            className="btn-outline" 
            style={styles.outlineBtn} 
            onClick={() => setView("create")}
          >
            + Launch Project
          </button>
        )}
      </div>

      {/* 🔷 Fully Dynamic Stats Section */}
      {/* We pass the campaigns array to Stats.js which handles all the math  */}
      <div style={styles.statsRow}>
        <Stats campaigns={campaigns} />
      </div>
    </div>
  );
};

const styles = {
  heroContainer: { textAlign: "center", padding: "80px 0" },
  badge: {
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: "20px",
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    color: "#60a5fa",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "24px",
    border: "1px solid rgba(59, 130, 246, 0.2)"
  },
  title: { 
    fontSize: "64px", 
    margin: "0 0 24px 0", 
    lineHeight: "1.1",
    fontWeight: "800" 
  },
  subtitle: { 
    maxWidth: "700px", 
    margin: "0 auto 40px auto", 
    color: "#94a3b8", 
    fontSize: "18px", 
    lineHeight: "1.6" 
  },
  buttonGroup: { 
    display: "flex", 
    gap: "15px", 
    justifyContent: "center", 
    marginBottom: "80px" 
  },
  mainBtn: { 
    fontSize: "16px", 
    padding: "14px 32px",
    boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)"
  },
  outlineBtn: { 
    background: "transparent", 
    border: "1px solid #334155", 
    color: "white", 
    padding: "14px 32px", 
    borderRadius: "8px", 
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  statsRow: { 
    marginTop: "40px",
    width: "100%" 
  }
};

export default Hero;