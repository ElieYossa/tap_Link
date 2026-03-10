import urequests
import json
from uLoRa import LoRa

def on_receive(payload):
    print("Gateway reçu LoRa:", payload)
    data = json.loads(payload)
    
    url = "http://ton-backend-ip:3000/api/tap/purchase"
    headers = {'Content-Type': 'application/json'}
    
    try:
        response = urequests.post(url, data=json.dumps(data), headers=headers)
        print("Backend Response:", response.text)
    except Exception as e:
        print("Erreur de connexion Backend:", e)