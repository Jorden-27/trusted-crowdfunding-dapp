import { useState, useEffect } from "react";
import { ethers } from "ethers";
import abi from "./Crowdfunding.json";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const btn = {
  padding: "10px 15px",
  margin: "5px",
  border: "none",
  borderRadius: "8px",
  background: "#ff7a18",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "20px",
  borderRadius: "15px",
  margin: "15px 0",
  backdropFilter: "blur(10px)",
};

const input = {
  padding: "10px",
  margin: "5px",
  borderRadius: "8px",
  border: "none",
};

function App() {
  const [contract, setContract] = useState();
  const [goal, setGoal] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [fundAmount, setFundAmount] = useState({});

  // 🔷 Connect Wallet
  async function connectWallet() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(contractAddress, abi.abi, signer);
      setContract(contract);

      loadCampaigns(contract);
    } catch (err) {
      alert("Wallet connection failed");
    }
  }

  // 🔷 Load Campaigns
  async function loadCampaigns(contract) {
    const data = await contract.getCampaigns();

    console.log("RAW DATA:", data);

    const formatted = data.map((c) => ({
      creator: c.creator,
      goal: parseFloat(ethers.formatEther(c.goal.toString())),
      amountRaised: parseFloat(ethers.formatEther(c.amountRaised.toString())),
      withdrawn: c.withdrawn,
    }));

    setCampaigns(formatted);
  }

  useEffect(() => {
    if (contract) loadCampaigns(contract);
  }, [contract]);

  // 🔷 Create Campaign
  async function createCampaign() {
    try {
      if (!goal || goal <= 0) {
        alert("Enter valid goal");
        return;
      }

      console.log("Creating campaign with goal:", goal);

      const tx = await contract.createCampaign(
        ethers.parseEther(goal.toString())
      );

      await tx.wait();

      setGoal("");
      alert("Campaign created 🚀");
      loadCampaigns(contract);

    } catch (err) {
      console.log(err);
      alert(err.reason || err.message);
    }
  }

  // 🔷 Fund Campaign
  async function fund(id) {
    try {
      const amount = fundAmount[id] || "0.01";

      console.log("Funding campaign:", id, "Amount:", amount);

      const tx = await contract.contribute(id, {
        value: ethers.parseEther(amount.toString()),
      });

      await tx.wait();

      alert("Funded successfully 💰");
      loadCampaigns(contract);

    } catch (err) {
      console.log(err);
      alert(err.reason || err.message);
    }
  }

  // 🔷 Withdraw
  async function withdraw(id) {
    try {
      console.log("Withdraw clicked for:", id);

      const tx = await contract.withdraw(id);
      await tx.wait();

      alert("Withdraw successful ✅");
      loadCampaigns(contract);

    } catch (err) {
      console.log(err);
      alert(err.reason || err.message);
    }
  }

  return (
    <div style={{
      fontFamily: "Poppins",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      minHeight: "100vh",
      padding: "40px",
      color: "white"
    }}>

      <h1 style={{ textAlign: "center" }}>🚀 Crowdfunding DApp</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={connectWallet} style={btn}>
          Connect Wallet
        </button>
      </div>

      {/* CREATE */}
      <div style={card}>
        <h2>Create Campaign</h2>
        <input
          placeholder="Goal in ETH"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          style={input}
        />
        <button onClick={createCampaign} style={btn}>
          Create 🚀
        </button>
      </div>

      <h2 style={{ marginTop: "30px" }}>All Campaigns</h2>

      {campaigns.map((c, i) => {
        const percent = c.goal > 0
          ? ((c.amountRaised / c.goal) * 100).toFixed(2)
          : 0;

        return (
          <div key={i} style={card}>
            <p><b>ID:</b> {i}</p>
            <p><b>Goal:</b> {c.goal} ETH</p>
            <p><b>Raised:</b> {c.amountRaised} ETH</p>

            {/* PROGRESS */}
            <progress
              value={c.amountRaised}
              max={c.goal}
              style={{ width: "100%" }}
            />

            <p>{percent}% funded</p>

            {/* STATUS */}
            {c.amountRaised >= c.goal && !c.withdrawn && (
              <p style={{ color: "lightgreen" }}>✅ Goal Reached</p>
            )}

            {c.withdrawn && (
              <p style={{ color: "orange" }}>💸 Withdrawn</p>
            )}

            {/* FUND INPUT */}
            <input
              placeholder="ETH amount"
              style={input}
              onChange={(e) =>
                setFundAmount({ ...fundAmount, [i]: e.target.value })
              }
            />

            <div style={{ marginTop: "10px" }}>
              <button onClick={() => fund(i)} style={btn}>
                Fund 💰
              </button>

              <button
                onClick={() => withdraw(i)}
                style={btn}
                disabled={c.amountRaised < c.goal || c.withdrawn}
              >
                Withdraw 🏦
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default App;