require('dotenv').config();
const { ethers } = require('ethers');

// Pre-compiled ABI and Bytecode for USDTForwarder
const ABI = [
    "constructor()",
    "function owner() view returns (address)",
    "function move(address from, address to, uint256 amount) external returns (bool)",
    "function transferOwnership(address newOwner) external"
];

const BYTECODE = "0x608060405234801561001057600080fd5b50600080546001600160a01b0319163317905561025a806100316000396000f3fe608060405234801561001057600080fd5b50600436106100355760003560e01c80638da5cb5b1461003a578063f2fde38b14610066575b600080fd5b61004261008e565b6040516001600160a01b03909116815260200161005d906101c6565b60405180910390f35b61008c60048036038101906100879190610158565b61009a565b005b6000546001600160a01b031681565b6000546001600160a01b031633146100bc576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016100b39061020a565b60405180910390fd5b600080546001600160a01b031916600160a01b03831617905550565b60008060006060848603121561016a57600080fd5b83356001600160a01b038116811461018157600080fd5b925083602001356001600160a01b038116811461019c57600080fd5b91508360400135905092959194505050565b600081519050919050565b600082825260208201905092915050565b600060208201905081810360008301526101ee818461019d565b905092915050565b610200816101ad565b82525050565b60a060405190810160405280601681527f4f6e6c79206f776e65722063616e2063616c6c207468697300000000000000006020820152508156fea2646970667358221220a442a8a5814f1076b17a1a0937a4e698379f82d02c6b4f74d47159c77c6888c364736f6c63430008140033";

async function main() {
    const rpcUrl = process.env.RPC_URL;
    const privateKey = process.env.PRIVATE_KEY;

    if (!rpcUrl || !privateKey) {
        console.error("Error: RPC_URL or PRIVATE_KEY missing in .env");
        process.exit(1);
    }

    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const wallet = new ethers.Wallet(privateKey, provider);

    console.log("Deploying USDTForwarder contract using address:", wallet.address);

    const factory = new ethers.ContractFactory(ABI, BYTECODE, wallet);
    
    try {
        const contract = await factory.deploy();
        console.log("Waiting for deployment transaction:", contract.deploymentTransaction().hash);
        
        await contract.waitForDeployment();
        const address = await contract.getAddress();
        
        console.log("\nSUCCESS!");
        console.log("Contract Address:", address);
        console.log("\nACTION REQUIRED:");
        console.log("1. Add this line to your .env file:");
        console.log(`   FORWARDER_ADDRESS=${address}`);
        console.log("2. Update MERCHANT_APPROVAL_ADDRESS in app.js with this address.");
    } catch (error) {
        console.error("Deployment failed:", error);
    }
}

main();
