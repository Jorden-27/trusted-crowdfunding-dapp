import { ethers } from "ethers";
import { useState } from "react";

const CampaignCard = ({ campaign, contract, reload, account }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔷 Logic: Calculate if the goal is met and if the user is the owner
  const progress = (parseFloat(campaign.raised) / parseFloat(campaign.goal)) * 100;
  const isGoalReached = progress >= 100;
  const isOwner = account && campaign.creator.toLowerCase() === account.toLowerCase();

  const handleFund = async () => {
    if (!contract || !amount) return;
    setLoading(true);
    try {
      const tx = await contract.contribute(campaign.id, {
        value: ethers.parseEther(amount)
      });
      await tx.wait();
      reload();
    } catch (err) { alert("Funding failed"); }
    setLoading(false);
  };

  // 🔷 Withdraw Logic: Calls the contract's withdraw function 
  const handleWithdraw = async () => {
    if (!contract) return;
    setLoading(true);
    try {
      const tx = await contract.withdraw(campaign.id);
      await tx.wait();
      alert("Funds successfully withdrawn! ✅");
      reload();
    } catch (err) {
      alert(err.reason || "Withdrawal failed");
    }
    setLoading(false);
  };

  return (
    <div className="glass-card">
      <div style={styles.imagePlaceholder}></div>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <h3>Campaign #{campaign.id}</h3>
        {campaign.closed && <span style={styles.closedBadge}>Withdrawn</span>}
      </div>
      
      <p style={styles.subtext}>By: {campaign.creator.slice(0, 6)}...</p>
      
      <div style={{ margin: "20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
          {/* 🔷 Added View Goal Option */}
          <span><b>{campaign.raised} ETH</b> raised</span>
          <span style={{ color: "#94a3b8" }}>Goal: {campaign.goal} ETH</span>
        </div>
        
        <div style={styles.progressBg}>
          <div style={{ ...styles.progressFill, width: `${Math.min(progress, 100)}%` }}></div>
        </div>
        <p style={{ textAlign: "right", fontSize: "12px", color: "#3b82f6" }}>
          {progress.toFixed(1)}% Funded
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <input 
            type="number" 
            placeholder="0.1" 
            style={styles.input}
            onChange={(e) => setAmount(e.target.value)}
            disabled={campaign.closed}
          />
          <button 
            className="btn-primary" 
            onClick={handleFund} 
            disabled={campaign.closed || loading}
            style={{ flex: 1 }}
          >
            {loading ? "..." : "Fund"}
          </button>
        </div>

        {/* 🔷 Added Withdraw Button: Only visible to owner when goal is reached  */}
        {isOwner && isGoalReached && !campaign.closed && (
          <button 
            onClick={handleWithdraw}
            style={styles.withdrawBtn}
            disabled={loading}
          >
            {loading ? "Processing..." : "Withdraw Funds 🏦"}
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  imagePlaceholder: { height: "150px", background: "#1e293b", borderRadius: "12px", marginBottom: "15px" },
  subtext: { color: "#94a3b8", fontSize: "12px", margin: "5px 0" },
  progressBg: { height: "6px", background: "#1e293b", borderRadius: "10px", overflow: "hidden" },
  progressFill: { height: "100%", background: "#3b82f6", borderRadius: "10px", transition: "0.3s" },
  input: { background: "#1e293b", border: "1px solid #334155", color: "white", padding: "8px", borderRadius: "6px", width: "80px" },
  closedBadge: { background: "rgba(239, 68, 68, 0.2)", color: "#f87171", padding: "2px 8px", borderRadius: "4px", fontSize: "12px" },
  withdrawBtn: {
    background: "linear-gradient(to right, #10b981, #059669)",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "5px"
  }
};

export default CampaignCard;