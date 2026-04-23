import os
from PIL import Image

entrada = "../photo"
salida = "../photo"

os.makedirs(salida, exist_ok=True)

contador = 1

for archivo in os.listdir(entrada):
    if archivo.lower().endswith((".jpg", ".jpeg")):
        
        ruta = os.path.join(entrada, archivo)
        
        # Abrir imagen
        img = Image.open(ruta)
        
        # Redimensionar manteniendo proporción
        img.thumbnail((800, 800))
        
        # Nuevo nombre
        nuevo_nombre = f"{contador}.jpg"
        nueva_ruta = os.path.join(salida, nuevo_nombre)
        
        # Guardar imagen
        img.save(nueva_ruta, "JPEG")
        
        contador += 1

