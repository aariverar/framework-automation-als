import os

html_features_template = os.path.join(os.getcwd(), "src", "test", "resources", "template_html", "overview-features.html")
html_for_each_feature_template = os.path.join(os.getcwd(), "src", "test", "resources", "template_html", "report-feature.html")
report_folder_path = os.path.join(os.getcwd(), "src", "test", "reports")
template_folder_path = os.path.join(os.getcwd(), "src", "test", "resources", "template_html")
source_files = ["logo_tsoft.png", "main.js", "style.css", "icon.ico"]
source_dir_path = os.getcwd()
source_directories = ["screenshots"]
json_behave_path = os.path.join(os.getcwd(), "json.pretty.output")
json_new_path = os.path.join(os.getcwd(), "New.pretty.output")
word_path1 = os.path.join(os.getcwd(), "Evidencias")

# Diccionario para validar las expresiones regulares
diccionario_regex = {
    "correo_ofuscado": r'^[A-Za-z0-9]{3}\*{1,}@[\w.-]+\.\w{2,}$',
    "telefono_ofuscado": r'^\*+\d{2}$',
    "fecha_hora": r'^\d{2}\s[A-Z][a-z]{2}\.\s\d{4}\s-\s\d{2}:\d{2}\s(a\.m|p\.m)$',
    "monto_formateado": r'^(S\/|\$)\s-?\d{1,3}(?:,\d{3})*(\.\d{2})$',
    "plazo_dias": r'^\d+\sdías$',
    "fecha": r'^\d{2}\s[A-Z][a-z]{2}\.\s\d{4}$'
}