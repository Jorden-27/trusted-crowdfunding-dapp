import { useState } from "react";
import { ethers } from "ethers";

const CreateModal = ({ contract, setView, reload }) => {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contract || !goal) return;

    setLoading(true);
    try {
      // Logic: Convert ETH to Wei before sending to contract
      const tx = await contract.createCampaign(ethers.parseEther(goal));
      await tx.wait();
      
      alert("Campaign Launched! 🚀");
      reload(); // Refresh the list
      setView("explore"); // Redirect to explore page
    } catch (err) {
      console.error(err);
      alert("Transaction failed.");
    }
    setLoading(false);
  };

  return (
    <div style={styles.overlay}>
      <div className="glass-card" style={styles.modal}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>Create New Campaign</h2>
          <button onClick={() => setView("home")} style={styles.closeBtn}>✕</button>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Campaign Goal (ETH)</label>
          <input 
            type="number" 
            step="0.01"
            placeholder="e.g. 5.5" 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            style={styles.input}
            required
          />
          <p style={styles.hint}>Funds will be sent directly to your connected wallet once the goal is reached.</p>
          
          <button type="submit" className="btn-primary" disabled={loading} style={styles.submitBtn}>
            {loading ? "Confirming on Blockchain..." : "Launch Campaign"}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.8)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  modal: { width: "100%", maxWidth: "450px", padding: "40px" },
  closeBtn: { background: "none", border: "none", color: "white", fontSize: "20px", cursor: "pointer" },
  form: { marginTop: "20px", display: "flex", flexDirection: "column", gap: "15px" },
  label: { fontSize: "14px", color: "#94a3b8" },
  input: { background: "#1e293b", border: "1px solid #334155", padding: "12px", borderRadius: "8px", color: "white", outline: "none" },
  hint: { fontSize: "12px", color: "#64748b" },
  submitBtn: { padding: "14px", marginTop: "10px" }
};

export default CreateModal;