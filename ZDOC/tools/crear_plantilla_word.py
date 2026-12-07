"""Genera la plantilla de evidencias TSOFT (Plantilla2.docx) para una plataforma nueva.

Parte de la plantilla de WEB y cambia:
  * el bloque superior ("Navegador" / {{browser}}) por el que indiques;
  * las 4 columnas de la tabla "Datos de Prueba" (Nombre, Apellido, Correo, Telefono).

Las demás variables ({{hostname}}, {{username}}, {{os_info}}, {{cpu_info}}, {{cpu_cores}},
{{total_memory}}, {{timezone_info}}, {{current_datetimex}}) se conservan y las rellena word_generate.py.

Uso (desde E:\\FW):
  python ZDOC\\tools\\crear_plantilla_word.py ^
      --destino DESKTOP\\src\\test\\resources\\template\\Plantilla2.docx ^
      --bloque "Aplicación=aplicacion" ^
      --columnas "Caso=caso,Valor A=valor_a,Valor B=valor_b,Esperado=esperado"

Cada par es  "Texto que se ve en el Word=nombre_de_variable".
"""
import argparse
import os
import sys

from docx import Document

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ORIGEN_POR_DEFECTO = os.path.join(RAIZ, "WEB", "src", "test", "resources", "template", "Plantilla2.docx")

ETIQUETAS_ORIGEN = ["Nombre", "Apellido", "Correo", "Telefono"]
VARIABLES_ORIGEN = ["{{nombre}}", "{{apellido}}", "{{correo}}", "{{telefono}}"]


def separar(par):
    texto, _, variable = par.partition("=")
    if not texto.strip() or not variable.strip():
        sys.exit(f'Par inválido "{par}". Usa el formato "Texto=variable".')
    return texto.strip(), variable.strip()


def fijar_texto(parrafo, texto):
    # Conserva el formato del primer run y vacía el resto (Word suele partir el texto en varios runs)
    parrafo.runs[0].text = texto
    for run in parrafo.runs[1:]:
        run.text = ""


def reemplazar(doc, original, nuevo):
    cambios = 0
    for tabla in doc.tables:
        for fila in tabla.rows:
            for celda in fila.cells:
                for parrafo in celda.paragraphs:
                    if parrafo.text.strip() == original:
                        fijar_texto(parrafo, nuevo)
                        cambios += 1
    if cambios == 0:
        sys.exit(f'No se encontró "{original}" en la plantilla de origen.')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--origen", default=ORIGEN_POR_DEFECTO, help="Plantilla de partida (por defecto la de WEB).")
    ap.add_argument("--destino", required=True, help="Ruta del .docx a generar.")
    ap.add_argument("--bloque", required=True, help='Bloque superior, p. ej. "Dispositivo=dispositivo".')
    ap.add_argument("--columnas", required=True, help="Exactamente 4 pares separados por coma.")
    args = ap.parse_args()

    columnas = [separar(p) for p in args.columnas.split(",")]
    if len(columnas) != 4:
        sys.exit("La tabla de datos de la plantilla tiene 4 columnas: indica exactamente 4 pares.")
    etiqueta_bloque, variable_bloque = separar(args.bloque)

    doc = Document(args.origen)
    reemplazar(doc, "Navegador", etiqueta_bloque)
    reemplazar(doc, "{{browser}}", "{{%s}}" % variable_bloque)
    for original, (texto, _) in zip(ETIQUETAS_ORIGEN, columnas):
        reemplazar(doc, original, texto)
    for original, (_, variable) in zip(VARIABLES_ORIGEN, columnas):
        reemplazar(doc, original, "{{%s}}" % variable)

    os.makedirs(os.path.dirname(os.path.abspath(args.destino)), exist_ok=True)
    doc.save(args.destino)
    print(f"Plantilla generada: {args.destino}")
    print("Variables a pasar a DocxTemplate.render():", variable_bloque, [v for _, v in columnas])


if __name__ == "__main__":
    main()
