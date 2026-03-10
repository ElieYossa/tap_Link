import time
from machine import Pin
from config import VALVE_PIN, FLOW_SENSOR_PIN
from lora_manager import LoRaManager

valve = Pin(VALVE_PIN, Pin.OUT)
valve.value(0)

def start_distribution(rfid):
    lora_mgr.send_request(rfid, "TAP_01")
    
    if lora_mgr.wait_for_auth():
        print("Accès accordé !")
        valve.value(1)
        
        time.sleep(5) 
        
        valve.value(0)
        
        lora_mgr.send_request(rfid, "TAP_01", liters=15)
        print("Transaction envoyée.")

while True:
    rfid_id = "4837A92"
    if rfid_id:
        start_distribution(rfid_id)
    time.sleep(2)