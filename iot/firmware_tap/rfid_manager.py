from machine import Pin, SoftSPI
from mfrc522 import MFRC522
import utime

class RFIDManager:
    def __init__(self, sck=18, mosi=23, miso=19, rst=4, sda=5):
        """
        Initialise le lecteur RFID via SoftSPI pour une flexibilité maximale des pins.
        """
        self.sck = sck
        self.mosi = mosi
        self.miso = miso
        self.rst = rst
        self.sda = sda
        
        self.spi = SoftSPI(
            baudrate=1000000, 
            polarity=0, 
            phase=0, 
            sck=Pin(self.sck), 
            mosi=Pin(self.mosi), 
            miso=Pin(self.miso)
        )
        
        self.reader = MFRC522(spi=self.spi, gpioRst=self.rst, gpioCs=self.sda)
        print("RFID Reader: Initialisé et prêt.")

    def read_uid(self):
        """
        Tente de lire une carte. Retourne l'UID en format string (ex: '4837A92') 
        ou None si aucune carte n'est détectée.
        """
        (stat, tag_type) = self.reader.request(self.reader.CARD_REQIDL)
        
        if stat == self.reader.OK:
            (stat, raw_uid) = self.reader.anticoll()
            
            if stat == self.reader.OK:
                rfid_id = "{:02x}{:02x}{:02x}{:02x}".format(raw_uid[0], raw_uid[1], raw_uid[2], raw_uid[3])
                return rfid_id.upper()
        
        return None

    def wait_for_card(self, timeout=0):
        """
        Boucle d'attente jusqu'à détection d'une carte.
        timeout=0 signifie attente infinie.
        """
        print("RFID: En attente d'une carte...")
        start_time = utime.time()
        
        while True:
            uid = self.read_uid()
            if uid:
                return uid
            
            if timeout > 0 and (utime.time() - start_time) > timeout:
                return None
            
            utime.sleep_ms(100)