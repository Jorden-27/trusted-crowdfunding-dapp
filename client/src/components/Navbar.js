import React from "react";

const Navbar = ({ account, setView, connectWallet, disconnectWallet }) => {
  return (
    <nav className="navbar" style={styles.nav}>
      {/* Brand Logo */}
      <div 
        className="logo" 
        style={styles.logo} 
        onClick={() => setView("home")}
      >
        <span style={styles.iconBox}>🔷</span>
        <span style={{ fontWeight: "700", letterSpacing: "-0.5px" }}>ChainFund</span>
      </div>
      
      {/* Navigation Links */}
      <div className="nav-links" style={styles.links}>
        <span onClick={() => setView("home")} style={styles.link}>Home</span>
        <span onClick={() => setView("explore")} style={styles.link}>Explore</span>
        <span onClick={() => setView("dashboard")} style={styles.link}>Dashboard</span>
      </div>

      {/* Action Buttons */}
      <div style={styles.actionArea}>
        {account && (
          <button 
            className="btn-primary" 
            style={styles.createBtn}
            onClick={() => setView("create")}
          >
            + New Campaign
          </button>
        )}

        {/* 🔷 Updated Button: Toggles between Connect and Disconnect */}
        <button 
          className="btn-primary" 
          onClick={account ? disconnectWallet : connectWallet} 
          style={styles.walletBtn}
          title={account ? "Click to Disconnect" : "Click to Connect"}
        >
          {account ? (
            <div style={styles.accountInfo}>
              <div style={styles.statusDot}></div>
              {/* Shows Logout hint on hover via title attribute */}
              {account.slice(0, 6)}...{account.slice(-4)}
            </div>
          ) : (
            "Connect Wallet"
          )}
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 5%",
    backgroundColor: "rgba(11, 17, 32, 0.9)",
    backdropFilter: "blur(12px)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
  },
  logo: { 
    fontSize: "22px", 
    cursor: "pointer", 
    display: "flex", 
    alignItems: "center", 
    gap: "10px",
    color: "#fff" 
  },
  iconBox: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    padding: "5px",
    borderRadius: "8px",
    fontSize: "18px"
  },
  links: { 
    display: "flex", 
    gap: "35px" 
  },
  link: { 
    cursor: "pointer", 
    color: "#94a3b8", 
    fontWeight: "500", 
    fontSize: "15px",
    transition: "0.3s" 
  },
  actionArea: {
    display: "flex",
    gap: "15px",
    alignItems: "center"
  },
  createBtn: {
    backgroundColor: "#2563eb",
    padding: "10px 20px",
    fontSize: "14px"
  },
  walletBtn: { 
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    minWidth: "150px",
    cursor: "pointer"
  },
  accountInfo: { 
    display: "flex", 
    alignItems: "center", 
    gap: "10px",
    fontSize: "14px" 
  },
  statusDot: { 
    width: "8px", 
    height: "8px", 
    backgroundColor: "#10b981", 
    borderRadius: "50%",
    boxShadow: "0 0 8px #10b981"
  }
};

export default Navbar;