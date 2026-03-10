export interface WaterPurchaseRequest {
    rfidId: string;
    tapId: number;
    liters: number;
}

export interface UserRegistration {
    rfidId: string;
}

export interface TopUpRequest {
    rfidId: string;
    amount: number;
}