from machine import Pin

LORA_PINS = {
    'miso': 19, 'mosi': 27, 'ss': 18, 
    'sck': 5, 'dio0': 26, 'reset': 14
}

VALVE_PIN = 25
FLOW_SENSOR_PIN = 33
LORA_FREQ = 868.0 