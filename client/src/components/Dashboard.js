const Dashboard = ({ account, campaigns }) => {
  const myCampaigns = campaigns.filter(c => c.creator.toLowerCase() === account.toLowerCase());
  const totalRaised = myCampaigns.reduce((acc, c) => acc + parseFloat(c.raised), 0);

  return (
    <div style={{ padding: "40px 0" }}>
      <h1 className="text-3xl font-bold">My Dashboard</h1>
      <p style={{ color: "#94a3b8" }}>{account}</p>

      <div className="campaign-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", margin: "30px 0" }}>
        <div className="glass-card"><h4>{myCampaigns.length}</h4><p>Created</p></div>
        <div className="glass-card"><h4>{totalRaised.toFixed(3)}</h4><p>ETH Raised</p></div>
        <div className="glass-card"><h4>0</h4><p>Backers</p></div>
        <div className="glass-card"><h4>0</h4><p>Funded</p></div>
      </div>

      <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", background: "#1e293b" }}>
        <div><small>Wallet</small><p>{account}</p></div>
        <div style={{ textAlign: "right" }}><small>Balance</small><p className="text-gradient">Ready</p></div>
      </div>
    </div>
  );
};

export default Dashboard;