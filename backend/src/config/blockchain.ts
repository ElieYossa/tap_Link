import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

export const RPC_URL = process.env.RPC_URL || "http://127.0.0.1:8545";
export const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
export const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || "";

export const provider = new ethers.JsonRpcProvider(RPC_URL);
export const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

export const WATER_ABI = [
    "function buyWater(string rfidId, uint256 tapId, uint256 liters)",
    "function getUserBalance(string rfidId) view returns (uint256)",
    "function registerUser(string rfidId)",
    "function topUpBalance(string rfidId, uint256 amount)",
    "event WaterPurchased(string indexed rfidId, uint256 liters, uint256 cost, uint256 tapId)"
];