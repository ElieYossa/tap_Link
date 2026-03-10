from uLoRa import LoRa
import json

class LoRaManager:
    def __init__(self, lora_instance):
        self.lora = lora_instance

    def send_request(self, rfid, tap_id, liters=0):
        data = {
            "rfid": rfid,
            "tapId": tap_id,
            "liters": liters
        }
        payload = json.dumps(data)
        self.lora.send(payload)
        print("LoRa Sent:", payload)

    def wait_for_auth(self):
        print("En attente d'autorisation LoRa...")
        return True