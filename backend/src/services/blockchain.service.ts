import { ethers } from "ethers";
import { wallet, CONTRACT_ADDRESS, WATER_ABI } from "../config/blockchain.js";
import { initDB } from "../models/database.js";

class BlockchainService {
    private contract: ethers.Contract | null = null;

    constructor() {
        try {
            if (!CONTRACT_ADDRESS || !WATER_ABI || !wallet) {
                throw new Error('Missing blockchain configuration');
            }
            this.contract = new ethers.Contract(CONTRACT_ADDRESS, WATER_ABI, wallet);
        } catch (error) {
            console.error('Failed to initialize blockchain contract:', error);
            this.contract = null;
        }
    }

    private ensureContract(): ethers.Contract {
        if (!this.contract) {
            throw new Error('Blockchain contract not initialized. Check your configuration.');
        }
        return this.contract;
    }

    async purchaseWater(rfidId: string, tapId: number, liters: number) {
        const contract = this.ensureContract();
        const buyWaterMethod = contract.buyWater;
        
        if (!buyWaterMethod) {
            throw new Error('buyWater method not available on contract');
        }
        
        const tx = await buyWaterMethod(rfidId, tapId, liters);
        
        if (!tx) {
            throw new Error('Failed to execute buyWater transaction');
        }
        
        const receipt = await tx.wait();
        
        if (!receipt) {
            throw new Error('Transaction receipt is null');
        }
        
        const db = await initDB();
        await db.run(
            'INSERT INTO local_transactions (rfidId, tapId, liters, txHash) VALUES (?, ?, ?, ?)',
            [rfidId, tapId, liters, receipt.hash]
        );

        return receipt;
    }

    async getBalance(rfidId: string) {
        const contract = this.ensureContract();
        const getUserBalanceMethod = contract.getUserBalance;
        
        if (!getUserBalanceMethod) {
            throw new Error('getUserBalance method not available on contract');
        }
        
        return await getUserBalanceMethod(rfidId);
    }
}

export default new BlockchainService();