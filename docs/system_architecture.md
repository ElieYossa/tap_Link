# TapLink System Architecture

## Overview

TapLink is designed as a multi-layer digital infrastructure that combines IoT hardware, cloud services, and blockchain technology to enable transparent and efficient water distribution in underserved communities.

The system architecture consists of four main layers:

1. User interaction layer
2. IoT device layer
3. Backend platform
4. Blockchain transparency layer

Each layer plays a specific role in ensuring reliable and secure water distribution.

---

## System Flow

The TapLink system works through the following operational flow:

1. A user approaches a smart tap and scans an RFID card.
2. The IoT controller reads the RFID identifier.
3. The device communicates with the backend API to verify the user.
4. If the user has sufficient balance, the tap opens automatically.
5. The water flow sensor measures the volume of water dispensed.
6. The device sends the water consumption data to the backend.
7. The backend processes the transaction and records it on the blockchain.
8. The transaction is stored in both the blockchain and the local database.

---

## High-Level Architecture

User  
↓  
RFID Card  
↓  
Smart Tap (IoT Device)  
↓  
Backend API  
↓  
Blockchain Smart Contract  
↓  
Data Analytics & Dashboard

---

## Core Components

### Users

Community members access water using RFID cards or digital payment systems.

### Smart Water Taps

Connected IoT devices that control water flow and communicate with the platform.

### Backend Platform

The central system responsible for transaction processing, device management, and analytics.

### Blockchain Layer

Ensures transparency and immutability of water distribution transactions.

---

## Design Principles

TapLink is designed following these key principles:

• Transparency  
• Low-cost infrastructure  
• Scalability  
• Resilience in low-connectivity environments  
• Open-source collaboration