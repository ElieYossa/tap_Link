# TapLink
Smart IoT Water Distribution Infrastructure Powered by Blockchain

## Overview

TapLink is a smart water distribution system designed to improve access to safe and affordable water in underserved communities.

The system combines **IoT smart taps, blockchain transparency, and digital payment systems** to create a transparent, accountable, and efficient water distribution infrastructure.

TapLink addresses key challenges commonly found in informal water distribution networks, including:

- water losses
- lack of transparency
- manual cash handling
- lack of usage monitoring
- inefficient infrastructure management

By deploying connected smart taps powered by solar energy, TapLink enables communities to access water using RFID cards or digital payment systems while ensuring that all transactions can be securely recorded.

---

## Key Features

• Smart IoT water taps with automated flow control  
• RFID-based user identification  
• Real-time water usage measurement  
• Blockchain-based transaction transparency  
• Mobile money compatible payment model  
• Offline-first infrastructure for low-connectivity environments  

---

## System Architecture

TapLink operates through four interconnected layers:

User  
↓  
RFID Card  
↓  
Smart Tap (IoT Device)  
↓  
Backend API Platform  
↓  
Blockchain Smart Contract  
↓  
Data Analytics Dashboard  

### IoT Layer

Smart taps installed in communities control water access and measure consumption using sensors and embedded controllers.

### Backend Platform

The backend platform processes device data, manages user accounts, and connects to the blockchain network.

### Blockchain Layer

Blockchain technology ensures transparent and tamper-proof recording of water transactions.

---

## Project Structure
TapLink/
│
├── README.md
├── LICENSE
├── .gitignore
│
├── blockchain/
│ ├── contracts/
│ ├── scripts/
│ └── docs/
│
├── iot/
│ ├── firmware/
│ ├── integration/
│ └── docs/
│
├── backend/
│ ├── api/
│ ├── database/
│ └── docs/
│
└── docs/


---

## Blockchain Module

The blockchain layer provides transparency and trust in water transactions.

Smart contracts manage:

- user balances
- smart tap registration
- water purchase transactions

The blockchain ensures that all transactions are **tamper-proof and auditable**.

---

## IoT Module

The IoT module powers the physical TapLink devices.

Each smart tap includes:

- microcontroller (ESP32)
- RFID reader
- water flow sensor
- solenoid valve
- connectivity module (WiFi / LoRa / GSM)

The device reads RFID cards, measures water flow, and communicates with the backend platform.

---

## Backend Platform

The backend connects IoT devices with blockchain infrastructure.

Core responsibilities include:

- device management
- user management
- transaction processing
- blockchain interaction
- system monitoring

The backend is built using:

Node.js  
Express.js  
Ethers.js  
PostgreSQL / SQLite  

---

## Current Deployment

TapLink has already deployed a **Minimum Viable Product (MVP)** with **12 smart tap installations** operating in real-world conditions.

These pilot deployments demonstrate:

- technical feasibility
- community adoption
- transaction traceability
- digital water infrastructure management

---

## Impact Vision

TapLink aims to create a new model of **transparent and digitally managed water infrastructure** for rapidly growing urban communities.

The system contributes to:

- improved water access
- reduced water losses
- transparent infrastructure management
- data-driven decision making

---

## Open Source Commitment

TapLink follows an open innovation approach.

By publishing parts of the system as open source, the project enables:

- collaboration with developers
- replication by NGOs and governments
- research on decentralized water infrastructure

---

## Contributing

Contributions are welcome.

Please read:

docs/contribution_guide.md

before submitting pull requests.

---

## License

This project is released under the MIT License.

See the LICENSE file for details.

---

## Contact

For collaboration or research partnerships, please contact the TapLink team.
