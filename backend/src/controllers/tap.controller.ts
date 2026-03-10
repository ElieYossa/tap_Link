import type { Request, Response } from "express";
import blockchainService from "../services/blockchain.service.js";

export const handleWaterPurchase = async (req: Request, res: Response) => {
    try {
        const { rfidId, tapId, liters } = req.body;
        console.log(`[IoT] Tentative d'achat : ${liters}L par ${rfidId} au robinet ${tapId}`);

        const receipt = await blockchainService.purchaseWater(rfidId, tapId, liters);
        
        res.status(200).json({
            success: true,
            message: "Eau autorisée",
            txHash: receipt.hash
        });
    } catch (error: any) {
        console.error("[Error]", error.message);
        res.status(400).json({ success: false, error: error.message });
    }
};

export const getBalance = async (req: Request, res: Response) => {
    try {
        const { rfidId } = req.params;
        
        if (!rfidId || typeof rfidId !== 'string') {
            return res.status(400).json({ error: "Invalid RFID ID" });
        }
        
        const balance = await blockchainService.getBalance(rfidId);
        res.json({ rfidId, balance });
    } catch (error: any) {
        res.status(404).json({ error: "Utilisateur non trouvé" });
    }
};