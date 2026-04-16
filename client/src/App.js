import { useState, useEffect } from "react";
import { ethers } from "ethers";
import abi from "./Crowdfunding.json";
import "./App.css";

// Component Imports
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import CampaignCard from "./components/CampaignCard";
import CreateModal from "./components/CreateModal";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function App() {
  const [view, setView] = useState("home"); // home, explore, dashboard, create
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [campaigns, setCampaigns] = useState([]);

  // --- Blockchain Connection ---
  const disconnectWallet = () => {
    setAccount("");
    setContract(null);
    setView("home"); // Optional: Redirect to home on logout
  };
  const connectWallet = async () => {
    try {
      if (!window.ethereum) return alert("Please install MetaMask!");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      
      setAccount(accounts[0]);
      
      const inst = new ethers.Contract(contractAddress, abi.abi, signer);
      setContract(inst);
      
      // Load initial data
      loadCampaigns(inst);
    } catch (err) {
      console.error("Connection error:", err);
    }
  };

  // --- Load Campaigns from Contract ---
  const loadCampaigns = async (inst) => {
    try {
      const data = await inst.getCampaigns();
      const formatted = data.map((c, i) => ({
        id: i,
        creator: c.creator,
        goal: ethers.formatEther(c.goal),
        raised: ethers.formatEther(c.amountRaised),
        closed: c.withdrawn
      }));
      setCampaigns(formatted);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  // Auto-reload if contract changes
  useEffect(() => {
    if (contract) loadCampaigns(contract);
  }, [contract]);

  return (
    <div className="min-h-screen">
      {/* Navbar always visible */}
      <Navbar 
        account={account} 
        setView={setView} 
        connectWallet={connectWallet} 
        disconnectWallet={disconnectWallet}
      />

      <main style={{ padding: "0 5%", maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Conditional Rendering based on View State */}
        {view === "home" && (
          <Hero setView={setView} campaigns={campaigns} />
        )}
        
        {view === "explore" && (
          <div style={{ padding: "40px 0" }}>
            <h1 className="text-3xl font-bold">Explore Campaigns</h1>
            <div className="campaign-grid">
              {campaigns.length > 0 ? (
                campaigns.map((c) => (
                  <CampaignCard 
                    key={c.id} 
                    campaign={c} 
                    contract={contract} 
                    reload={() => loadCampaigns(contract)} 
                    account={account}
                  />
                ))
              ) : (
                <p>No campaigns found. Be the first to start one!</p>
              )}
            </div>
          </div>
        )}

        {view === "dashboard" && (
          <Dashboard 
            account={account} 
            campaigns={campaigns} 
            contract={contract} 
            reload={() => loadCampaigns(contract)} 
          />
        )}

        {/* Create Campaign Modal */}
        {view === "create" && (
          <CreateModal 
            contract={contract} 
            setView={setView} 
            reload={() => loadCampaigns(contract)} 
          />
        )}
      </main>
    </div>
  );
}

export default App;