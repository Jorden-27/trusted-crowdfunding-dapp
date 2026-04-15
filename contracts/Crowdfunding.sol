// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Crowdfunding {

    struct Campaign {
        address creator;
        uint goal;
        uint amountRaised;
        bool withdrawn;
    }

    Campaign[] public campaigns;

    // 🔷 Create Campaign (goal in wei)
    function createCampaign(uint _goalInWei) public {
        require(_goalInWei > 0, "Goal must be greater than 0");

        campaigns.push(Campaign({
            creator: msg.sender,
            goal: _goalInWei,
            amountRaised: 0,
            withdrawn: false
        }));
    }

    // 🔷 Contribute ETH
    function contribute(uint campaignId) public payable {
        require(campaignId < campaigns.length, "Invalid campaign");

        Campaign storage c = campaigns[campaignId];

        require(msg.value > 0, "Send ETH to fund");
        require(!c.withdrawn, "Campaign closed");

        c.amountRaised += msg.value;
    }

    // 🔷 Withdraw funds (only if goal reached)
    function withdraw(uint campaignId) public {
        require(campaignId < campaigns.length, "Invalid campaign");

        Campaign storage c = campaigns[campaignId];

        require(msg.sender == c.creator, "Not creator");
        require(c.amountRaised >= c.goal, "Goal not reached");
        require(!c.withdrawn, "Already withdrawn");

        c.withdrawn = true;

        payable(c.creator).transfer(c.amountRaised);
    }

    // 🔷 Get all campaigns
    function getCampaigns() public view returns (Campaign[] memory) {
        return campaigns;
    }

    // 🔷 Get single campaign (useful for frontend)
    function getCampaign(uint campaignId) public view returns (Campaign memory) {
        require(campaignId < campaigns.length, "Invalid campaign");
        return campaigns[campaignId];
    }
}