import React from "react";

const Stats = ({ campaigns }) => {
  // 🔷 Dynamic Logic: Nothing is static here
  const totalCampaigns = campaigns.length;
  
  const totalRaised = campaigns.reduce((acc, c) => {
    return acc + parseFloat(c.raised);
  }, 0);

  // You can derive "Active" campaigns by checking the withdrawn status
  const activeCampaigns = campaigns.filter(c => !c.closed).length;

  // Calculate a dynamic success rate based on campaigns that reached their goal
  const successfulCampaigns = campaigns.filter(c => parseFloat(c.raised) >= parseFloat(c.goal)).length;
  const successRate = totalCampaigns > 0 
    ? ((successfulCampaigns / totalCampaigns) * 100).toFixed(0) 
    : 0;

  return (
    <div className="campaign-grid" style={styles.statsRow}>
      <StatCard 
        label="Total Campaigns" 
        value={totalCampaigns} 
        icon="🌐" 
      />
      <StatCard 
        label="Total Raised" 
        value={`${totalRaised.toFixed(2)} ETH`} 
        icon="💰" 
      />
      <StatCard 
        label="Active Now" 
        value={activeCampaigns} 
        icon="🔥" 
      />
      <StatCard 
        label="Success Rate" 
        value={`${successRate}%`} 
        icon="📈" 
      />
    </div>
  );
};

// Internal sub-component for the individual cards
const StatCard = ({ label, value, icon }) => (
  <div className="glass-card" style={styles.statCard}>
    <span style={styles.icon}>{icon}</span>
    <h3 style={styles.value}>{value}</h3>
    <p style={styles.label}>{label}</p>
  </div>
);

const styles = {
  statsRow: { marginTop: "40px" },
  statCard: { textAlign: "center", padding: "30px" },
  icon: { fontSize: "28px", display: "block", marginBottom: "12px" },
  value: { fontSize: "24px", margin: "0", fontWeight: "700" },
  label: { color: "#94a3b8", margin: "5px 0 0 0", fontSize: "14px" }
};

export default Stats;