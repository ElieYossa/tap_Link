# TapLink Backend Architecture

## Overview

The backend platform acts as the central coordination system of TapLink.

It connects the IoT devices, the blockchain network, and the operator dashboard.

---

## Core Responsibilities

The backend performs several key functions:

• processing water purchase requests  
• verifying user balances  
• communicating with the blockchain  
• storing transaction records  
• providing analytics and reporting tools

---

## Technology Stack

The backend platform is built using:

Node.js  
Express.js  
Ethers.js for blockchain interaction  
PostgreSQL or SQLite database

---

## API Endpoints

The backend exposes several API endpoints.

### User Management

POST /api/user/register  
POST /api/user/topup

---

### Tap Management

POST /api/tap/register  
GET /api/taps

---

### Water Transactions

POST /api/tap/water

This endpoint is used by IoT devices to report water consumption.

---

## Database Structure

The backend stores operational data in the following tables:

users  
taps  
transactions

---

### Users Table

Stores RFID card information and balances.

---

### Taps Table

Stores smart tap identifiers and location data.

---

### Transactions Table

Stores records of water purchases and blockchain transaction hashes.

---

## Blockchain Interface

The backend communicates with the smart contract using Ethers.js.

It submits transactions such as:

• user registration  
• balance top-up  
• water purchase transactions

---

## Operator Dashboard

The backend also provides data for monitoring dashboards.

These dashboards allow operators to track:

• water distribution  
• device activity  
• revenue generated