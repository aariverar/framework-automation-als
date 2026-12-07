import os
import shutil
from docx import Document
from docx.shared import Inches
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_PARAGRAPH_ALIGNMENT
import datetime
import platform
import psutil
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docxtpl import DocxTemplate
import random

# Constantes
PATH_RELATIVE_WORD = os.path.join(os.getcwd(), "src", "test", "resources","template","Plantilla2.docx")
PATH_PLANTILLA_BASE = os.path.join(os.getcwd(), "src", "test", "resources","Plantilla.docx")
TEMPLATE = 'template.png'
WORD_NAME_STANDAR = 'nombre_estandar_archivo_word.docx'
WORD_EXTENSION = '.docx'

def crear_word_desde_plantilla(ruta_evidencia):
    """Crea el Word de evidencias desde la plantilla TSOFT rellenando sus variables."""
    try:
        username = psutil.users()[0].name
    except IndexError:
        username = os.environ.get('USERNAME', '')
    datos = {
        'hostname': platform.node(),
        'username': username,
        'os_info': platform.platform(),
        'cpu_info': platform.processor(),
        'cpu_cores': psutil.cpu_count(logical=False),
        'total_memory': psutil.virtual_memory().total,
        'timezone_info': generar_hora(),
        'current_datetimex': generar_fecha(),
        'framework': 'Framework-API',
        'api': os.path.splitext(os.path.basename(ruta_evidencia))[0],
        'tipo_prueba': 'Servicios REST',
        'herramienta': 'Behave + Requests',
        'python_version': platform.python_version(),
    }
    plantilla = DocxTemplate(PATH_RELATIVE_WORD)
    plantilla.render(datos, autoescape=True)
    plantilla.save(ruta_evidencia)

def start_up_word(rutaEvidencia):
    insert_template = None
    try:
        
        # Crear una carpeta temporal para guardar el archivo de Word
        carpeta = 'Evidencias'
        os.makedirs(carpeta, exist_ok=True)

        if not os.path.exists(rutaEvidencia):
            try:
                crear_word_desde_plantilla(rutaEvidencia)
                doc = Document(rutaEvidencia)
            except Exception as e:
                print(f"[ERROR] No se pudo rellenar la plantilla TSOFT, se usa la plantilla base: {e}")
                doc = Document(PATH_PLANTILLA_BASE)
            print("[LOG] Se crea word de plantilla")
        else:
            doc = Document(rutaEvidencia)
            print("[LOG] Abre word creado")
        
        return doc
    except Exception as e:
        print(f"[ERROR] {e}")
    finally:
        if insert_template:
            insert_template.close()

def guardarWord(xword, ruta_evidencia_word):
    try:
        # Renombrar el archivo con el estado final
        xword.save(ruta_evidencia_word)

        print("[LOG] Word Guardado")

    except Exception as e:
        print(f"[ERROR] {e}")

def crear_tabla_inicio(doc, nombre_api):
    # Añadir un párrafo al final del documento
    #doc.add_paragraph()
    ROW1=2
    COL1=4
    # Establecer la fuente y el tamaño del texto
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(10)

    # Añadir una tabla con 3 filas y 4 columnas
    table = doc.add_table(rows=ROW1, cols=COL1)
    table.alignment = WD_ALIGN_PARAGRAPH.CENTER
    table.style = 'Table Grid'
    # Ajustar el ancho de las columnas
    for column in table.columns:
        for cell in column.cells:
            cell.width = doc.sections[0].page_width / 4.6

    # Añadir bordes y alinear verticalmente las celdas
    for i in range(ROW1):
        for o in range(COL1):
            table.cell(i, o).vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


    # Rellenar la tabla con los datos
    set_cell_text(table.cell(0,0),"QA Agile: ",bold=True,background_color=colorRGB("GRIS"))
    set_cell_text(table.cell(0,1),"Equipo de automatización")

    set_cell_text(table.cell(0,2),"Fecha Ejecución: ",bold=True,background_color=colorRGB("GRIS"))
    set_cell_text(table.cell(0,3),generar_fecha())

    set_cell_text(table.cell(1,0),"API: ",bold=True,background_color=colorRGB("GRIS"))
    table.cell(1, 1).merge(table.cell(1, 3))
    set_cell_text(table.cell(1,1),nombre_api)


    # Añadir un párrafo al final del documento
    doc.add_paragraph()
    print("[LOG] Se crea tabla Inicio")
   

def crear_tabla_response(doc,iteracion, caso, metodo, endPoint, status_response, value_response,headers,body,response):
      # Añadir un párrafo al final del documento
    #doc.add_paragraph()
    ROW1=6
    COL1=4
    # Establecer la fuente y el tamaño del texto
    p = doc.add_paragraph()
    run = p.add_run(f"Evidencia de Pruebas {iteracion}:")
    run.font.name = 'Arial'
    run.font.size = Pt(14)
    run.bold= True

    # Añadir una tabla con 3 filas y 4 columnas
    table = doc.add_table(rows=ROW1, cols=COL1)
    table.alignment = WD_ALIGN_PARAGRAPH.CENTER
    table.style = 'Table Grid'
    # Ajustar el ancho de las columnas
    for column in table.columns:
        for cell in column.cells:
            cell.width = doc.sections[0].page_width / 4.6
    table.autofit = False
    # Añadir bordes y alinear verticalmente las celdas
    for i in range(ROW1):
        for o in range(COL1):
            table.cell(i, o).vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


    # Rellenar la tabla con los datos
    set_cell_text(table.cell(0,0),"Caso: ",bold=True,background_color='D3D3D3')
    set_cell_text(table.cell(0,1),caso)

    set_cell_text(table.cell(0,2),"Método: ",bold=True,background_color='D3D3D3')
    set_cell_text(table.cell(0,3),metodo)

    set_cell_text(table.cell(1,0),"EndPoint: ",bold=True,background_color='D3D3D3')
    table.cell(1, 1).merge(table.cell(1, 3))
    set_cell_text(table.cell(1,1),endPoint)

    set_cell_text(table.cell(2,0),"Status Response: ",bold=True,background_color='D3D3D3')
    set_cell_text(table.cell(2,1),status_response)

    set_cell_text(table.cell(2,2),"Value Status Response: ",bold=True,background_color='D3D3D3')
    set_cell_text(table.cell(2,3),value_response )

    set_cell_text(table.cell(3,0),"Headers: ",bold=True,background_color='D3D3D3')
    table.cell(3, 1).merge(table.cell(3, 3))
    set_cell_text(table.cell(3,1),headers,alignment=WD_PARAGRAPH_ALIGNMENT.LEFT)

    set_cell_text(table.cell(4,0),"Body: ",bold=True,background_color='D3D3D3')
    table.cell(4, 1).merge(table.cell(4, 3))
    set_cell_text(table.cell(4,1),body,alignment=WD_PARAGRAPH_ALIGNMENT.LEFT)

    set_cell_text(table.cell(5,0),"Response: ",bold=True,background_color='D3D3D3')
    table.cell(5, 1).merge(table.cell(5, 3))
    set_cell_text(table.cell(5,1),response,alignment=WD_PARAGRAPH_ALIGNMENT.LEFT)
    # Añadir un párrafo al final del documento
    doc.add_paragraph()
    print("[LOG] Se crea tabla response")

def crear_tabla_validacion(doc,iteracion, expected_code, actual_code, status):
      # Añadir un párrafo al final del documento
    #doc.add_paragraph()
    ROW1=3
    COL1=2
    # Establecer la fuente y el tamaño del texto
    p = doc.add_paragraph()
    run = p.add_run(f"Validaciones {iteracion}:")
    run.font.name = 'Arial'
    run.font.size = Pt(14)
    run.bold= True

    # Añadir una tabla con 3 filas y 4 columnas
    table = doc.add_table(rows=ROW1, cols=COL1)
    table.alignment = WD_ALIGN_PARAGRAPH.CENTER
    table.style = 'Table Grid'
    # Ajustar el ancho de las columnas
    # column_widths = [2.0, 2.5, 2.0, 2.5]  # Ancho de las columnas en pulgadas
    # for i, width in enumerate(column_widths):
    #     for cell in table.columns[i].cells:
    #         cell.width = width * 914400
    table.autofit = False
    for column in table.columns:
        for cell in column.cells:
            cell.width = doc.sections[0].page_width / 4.6

    # Añadir bordes y alinear verticalmente las celdas
    for i in range(ROW1):
        for o in range(COL1):
            table.cell(i, o).vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


    # Rellenar la tabla con los datos
    set_cell_text(table.cell(0,0),"Resultado Esperado: ",bold=True,background_color=colorRGB("GRIS"))
    set_cell_text(table.cell(0,1),expected_code)

    set_cell_text(table.cell(1,0),"Status Real: ",bold=True,background_color=colorRGB("GRIS"))
    set_cell_text(table.cell(1,1),actual_code)

    set_cell_text(table.cell(2,0),"Validacion: ",bold=True,background_color=colorRGB("GRIS"))
    set_cell_text(table.cell(2,1),status,background_color=colorStatus(status))

    doc.add_paragraph()
    print("[LOG] Se crea tabla Validacion")


def set_cell_text(cell, text, bold=False, underline=False, background_color=None,alignment =WD_ALIGN_PARAGRAPH.CENTER,tipoLetra='Calibri',tamañoLetra=Pt(10)):
        run = cell.paragraphs[0].add_run(text)
        run.bold = bold
        run.underline = underline
        run.font.name = tipoLetra
        run.font.size = tamañoLetra
        cell.paragraphs[0].paragraph_format.alignment = alignment
        if background_color:
            cell_fill = OxmlElement('w:shd')
            cell_fill.set(qn('w:fill'),background_color)
            cell._element.get_or_add_tcPr().append(cell_fill)
        

def colorRGB(color):
    if color == "GRIS":
        return 'D3D3D3'
    else:
        return RGBColor(255,255,255)
    
def colorStatus(status):
    if status == "PASSED":
        return '68FF00'
    else:
        return 'FF0000' 

def generar_secuencia():
    # Obtener la fecha y hora actual en el formato "dd-MM-yyyy_hh-mm-ss"
    now = datetime.datetime.now()
    formatted_date = now.strftime("%d-%m-%Y_%H-%M-%S")
    return formatted_date


def generar_fecha():
    # Obtener la fecha actual en el formato "dd/MM/yyyy"
    now = datetime.datetime.now()
    formatted_date = now.strftime("%d-%m-%Y")
    return formatted_date

def generar_hora():
    # Obtener la hora actual en el formato "hh:mm:ss"
    now = datetime.datetime.now()
    formatted_time = now.strftime("%H:%M:%S")
    return formatted_time




# rutaEvidencia1 = os.path.join(os.getcwd(),"Evidencias","API2.docx")
# xdoc = start_up_word(rutaEvidencia1)
# crear_tabla_inicio(xdoc,"API PRUEBA","FAILED")
# crear_tabla_response(xdoc,1,"caso pr","post","hhtt´p","200","ok","hed","bod","res")
# crear_tabla_validacion(xdoc,1,"0200","499","FAILED")
# guardarWord(xdoc,rutaEvidencia1)
# xdoc = start_up_word(rutaEvidencia1)
# crear_tabla_response(xdoc,2," pr","get","hhtt´p","200","ok","hed","bod","res")
# crear_tabla_validacion(xdoc,2,"0200","0200","PASSED")
# guardarWord(xdoc,rutaEvidencia1)