# TapLink IoT Architecture

## Overview

The IoT layer is responsible for controlling physical water distribution.

Each TapLink unit is a connected smart water tap capable of identifying users, measuring water consumption, and communicating with the backend platform.

---

## Hardware Components

Each TapLink smart tap contains the following components:

### Microcontroller

The core device controlling the system.

Example platforms:

- ESP32
- Raspberry Pi Pico W

Responsibilities:

• running device firmware  
• connecting to the internet  
• managing sensors and actuators

---

### RFID Reader

Used to identify users.

Example hardware:

MFRC522 RFID reader

The reader detects RFID cards and sends the unique identifier to the controller.

---

### Water Flow Sensor

Used to measure the volume of water dispensed.

Example:

YF-S201 flow sensor

The sensor generates electrical pulses proportional to the water flow.

---

### Solenoid Valve

Controls the physical opening and closing of the water tap.

The valve is activated by the microcontroller.

---

### Connectivity Module

Allows the device to communicate with the backend platform.

Possible technologies include:

• WiFi  
• LoRa  
• GSM

---

## Device Operation

The device follows this workflow:

1. Wait for RFID card
2. Read card ID
3. Send verification request to backend
4. Open valve if balance is sufficient
5. Measure water flow
6. Close valve when usage ends
7. Send transaction data to backend

---

## Offline Capability

TapLink devices can temporarily store transactions locally if internet connectivity is unavailable.

Stored transactions are synchronized once connectivity is restored.

---

## Device Identification

Each device has a unique identifier:

tapId

Devices also use API authentication keys to communicate securely with the backend.