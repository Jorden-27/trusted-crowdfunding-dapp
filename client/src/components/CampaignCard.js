import { ethers } from "ethers";
import { useState } from "react";

const CampaignCard = ({ campaign, contract, reload }) => {
  const [amount, setAmount] = useState("");
  const progress = (parseFloat(campaign.raised) / parseFloat(campaign.goal)) * 100;

  const handleFund = async () => {
    if (!contract || !amount) return;
    try {
      const tx = await contract.contribute(campaign.id, {
        value: ethers.parseEther(amount)
      });
      await tx.wait();
      reload();
    } catch (err) { alert("Funding failed"); }
  };

  return (
    <div className="glass-card">
      <div style={{ height: "180px", background: "#1e293b", borderRadius: "12px", marginBottom: "15px" }}></div>
      <h3>Campaign #{campaign.id}</h3>
      <p style={{ color: "#94a3b8", fontSize: "14px" }}>By: {campaign.creator.slice(0,6)}...</p>
      
      <div style={{ margin: "20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
          <span>{campaign.raised} ETH</span>
          <span className="text-gradient">{Math.min(progress, 100).toFixed(1)}%</span>
        </div>
        <div style={{ height: "6px", background: "#1e293b", borderRadius: "10px" }}>
          <div style={{ width: `${Math.min(progress, 100)}%`, height: "100%", background: "#3b82f6", borderRadius: "10px" }}></div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input 
          type="number" 
          placeholder="0.1" 
          style={{ background: "#1e293b", border: "1px solid #334155", color: "white", padding: "8px", borderRadius: "6px", width: "70px" }}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="btn-primary" onClick={handleFund} disabled={campaign.closed}>
          {campaign.closed ? "Closed" : "Fund"}
        </button>
      </div>
    </div>
  );
};

export default CampaignCard;