import os
from utils import *
from win32com.client import Dispatch
from PyPDF2 import PdfMerger
import re


# Directorio donde están los archivos .docx
input_folder = os.path.join(os.getcwd(), "src", "test", "reports","REGRE RUSBEL")
output_folder = os.path.join(os.getcwd(), "src", "test", "reports","REGRE RUSBEL PDF")
def convertir_word_a_pdf(carpeta_word, carpeta_pdf):
    """
    Convierte todos los documentos Word (.doc y .docx) en una carpeta a PDF.

    :param carpeta_word: Ruta de la carpeta que contiene los archivos Word.
    :param carpeta_pdf: Ruta de la carpeta donde se guardarán los PDFs.
    """
    # Crear la carpeta de salida si no existe
    if not os.path.exists(carpeta_pdf):
        os.makedirs(carpeta_pdf)

    # Inicializar Word
    word_app = Dispatch("Word.Application")
    word_app.Visible = False

    # Procesar cada archivo Word
    for archivo in os.listdir(carpeta_word):
        if archivo.endswith(".doc") or archivo.endswith(".docx"):
            archivo_word = os.path.join(carpeta_word, archivo)
            nombre_pdf = os.path.splitext(archivo)[0] + ".pdf"
            archivo_pdf = os.path.join(carpeta_pdf, nombre_pdf)

            try:
                print(f"[LOG] Convirtiendo: {archivo} a PDF...")
                doc = word_app.Documents.Open(archivo_word)
                doc.SaveAs(archivo_pdf, FileFormat=17)  # FileFormat=17 es el formato PDF
                doc.Close()
                print(f"[LOG] PDF guardado en: {archivo_pdf}")
            except Exception as e:
                print(f"[ERROR] No se pudo convertir {archivo} a PDF. Error: {e}")

    # Cerrar Word
    word_app.Quit()
    print("[LOG] Conversión completa.")

convertir_word_a_pdf(input_folder,output_folder)
for filename in os.listdir(output_folder):
    if filename.endswith(".pdf"):
        # Obtener solo el código TAP-XXX
        new_name = filename.split(" ")[0] + ".pdf"
        
        # Rutas de los archivos
        old_path = os.path.join(output_folder, filename)
        new_path = os.path.join(output_folder, new_name)
        
        # Renombrar el archivo
        os.rename(old_path, new_path)

print("Renombrado completado.")