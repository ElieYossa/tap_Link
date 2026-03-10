# TapLink Blockchain Architecture

## Purpose

The blockchain layer ensures transparency, traceability, and trust in the TapLink water distribution system.

By recording transactions on a blockchain network, TapLink creates an immutable ledger of water usage and payments.

This prevents manipulation of data and increases trust between communities, operators, and funding partners.

---
s
## Key Functions

The blockchain layer performs several important roles:

• Recording water purchase transactions  
• Managing user balances  
• Tracking smart tap activity  
• Providing verifiable transaction records

---

## Smart Contract

The TapLink system uses a smart contract responsible for managing the following entities:

### Users

Each user is identified by an RFID card ID.

Attributes:

- RFID identifier
- balance
- total water purchased

---

### Smart Taps

Each water point is registered as a device on the blockchain.

Attributes:

- tap ID
- location
- operational status

---

### Transactions

Every water purchase creates a blockchain transaction.

Attributes:

- user ID
- tap ID
- water amount
- transaction value
- timestamp

---

## Smart Contract Functions

The contract supports the following operations:

registerUser()  
topUpBalance()  
addTap()  
buyWater()  
getUserBalance()

---

## Event Logs

The blockchain emits events for transparency:

UserRegistered  
BalanceToppedUp  
TapAdded  
WaterPurchased

---

## Network Considerations

To ensure low transaction costs and scalability, TapLink is designed to run on Layer 2 blockchain networks.

Possible networks include:

• Polygon  
• Optimism  
• Arbitrum

These networks significantly reduce transaction fees while maintaining security.

---

## Transparency Benefits

Blockchain integration enables:

• verifiable water distribution data  
• tamper-proof transaction records  
• improved accountability for infrastructure operators