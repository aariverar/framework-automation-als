"""Escanea E:\\FW (API, WEB, MOBILE) y genera ZDOC\\web\\data.js para el visor de arquitectura.

Uso (desde cualquier carpeta):
    python ZDOC\\tools\\generar_arch_web.py

Qué extrae (solo metadatos; nunca valores de celdas, contraseñas ni tokens):
  * árbol de archivos con tamaño, líneas y capa (feature / hooks / steps / pages / library / ...)
  * Python: clases, funciones/métodos e imports internos (src.test.*)  -> aristas del grafo
  * .feature: escenarios, tags y pasos; enlace feature -> steps por coincidencia de texto de los decoradores
  * .xlsx: nombres de hoja y encabezados
  * .properties/.ini: solo las claves
"""
import ast
import json
import os
import re
import sys
from datetime import datetime

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SALIDA = os.path.join(RAIZ, "ZDOC", "web", "data.js")
FRAMEWORKS = ["API", "WEB", "MOBILE"]

IGNORAR_DIRS = {"__pycache__", ".venv", ".git", "reports", "Evidencias", "screenshots", "drivers", "node_modules"}
IGNORAR_ARCHIVOS = {"json.pretty.output", "New.pretty.output", "output.xml"}
EXT_TEXTO = {".py", ".feature", ".ini", ".properties", ".md", ".txt", ".yml", ".yaml", ".html", ".css", ".js", ".json", ".ps1"}
EXT_BINARIO_NOMBRADO = {".xlsx", ".docx", ".png", ".jpg", ".ico", ".exe", ".wdp"}


def capa_de(ruta):
    p = ruta.replace("\\", "/")
    nombre = p.rsplit("/", 1)[-1]
    if p.endswith(".feature"):
        return "feature"
    if p.endswith("features/environment.py"):
        return "hooks"
    if "/features/steps/" in p:
        return "steps"
    if "/pages/Objects/" in p:
        return "objects"
    if "/pages/" in p:
        return "pages"
    if "/library/" in p:
        return "library"
    if "/resources/" in p:
        return "resources"
    if "/config/" in p:
        return "library"
    if "/" not in p:
        if nombre in ("behave.ini", "requirements.txt", "azure-pipelines.yml") or nombre.endswith((".properties", ".ini")):
            return "config"
        return "docs" if nombre.endswith(".md") else "config"
    return "otros"


def contar_lineas(ruta):
    try:
        with open(ruta, "r", encoding="utf-8", errors="replace") as f:
            return sum(1 for _ in f)
    except OSError:
        return 0


def modulo_a_ruta(fw_dir, modulo):
    """src.test.library.utils -> <fw>/src/test/library/utils.py (o paquete)."""
    partes = modulo.split(".")
    base = os.path.join(fw_dir, *partes)
    if os.path.isfile(base + ".py"):
        return base + ".py"
    if os.path.isfile(os.path.join(base, "__init__.py")):
        return os.path.join(base, "__init__.py")
    return None


def analizar_python(ruta, fw_dir):
    info = {"clases": [], "funciones": [], "imports": [], "steps": []}
    try:
        with open(ruta, "r", encoding="utf-8", errors="replace") as f:
            arbol = ast.parse(f.read())
    except SyntaxError:
        return info
    for nodo in arbol.body:
        if isinstance(nodo, ast.ClassDef):
            metodos = [n.name for n in nodo.body if isinstance(n, ast.FunctionDef)]
            info["clases"].append({"nombre": nodo.name, "linea": nodo.lineno, "metodos": metodos})
        elif isinstance(nodo, ast.FunctionDef):
            info["funciones"].append({"nombre": nodo.name, "linea": nodo.lineno})
            for dec in nodo.decorator_list:
                if isinstance(dec, ast.Call) and getattr(dec.func, "id", "") in ("given", "when", "then", "step"):
                    if dec.args and isinstance(dec.args[0], ast.Constant) and isinstance(dec.args[0].value, str):
                        info["steps"].append({"tipo": dec.func.id, "texto": dec.args[0].value, "linea": nodo.lineno})
    destinos = set()
    for nodo in ast.walk(arbol):
        modulos = []
        if isinstance(nodo, ast.Import):
            modulos = [a.name for a in nodo.names]
        elif isinstance(nodo, ast.ImportFrom) and nodo.module:
            modulos = [nodo.module] + [f"{nodo.module}.{a.name}" for a in nodo.names]
        for m in modulos:
            if m.startswith("src.test"):
                destino = modulo_a_ruta(fw_dir, m)
                if destino and os.path.abspath(destino) != os.path.abspath(ruta):
                    destinos.add(os.path.relpath(destino, RAIZ).replace("\\", "/"))
    info["imports"] = sorted(destinos)
    return info


def analizar_feature(ruta):
    escenarios, tags_total, pasos = [], set(), []
    tags_pendientes = []
    ultimo_kw = "Given"
    with open(ruta, "r", encoding="utf-8", errors="replace") as f:
        for linea in f:
            s = linea.strip()
            if s.startswith("@"):
                tags_pendientes = s.split()
                tags_total.update(t for t in tags_pendientes if t.startswith("@"))
            elif s.startswith(("Scenario Outline:", "Scenario:")):
                nombre = s.split(":", 1)[1].strip()
                escenarios.append({"nombre": nombre, "tags": tags_pendientes})
                tags_pendientes = []
            else:
                m = re.match(r"^(Given|When|Then|And|But)\s+(.*)$", s)
                if m:
                    kw = m.group(1)
                    if kw in ("Given", "When", "Then"):
                        ultimo_kw = kw
                    pasos.append({"tipo": ultimo_kw.lower(), "texto": m.group(2).strip()})
    return {"escenarios": escenarios, "tags": sorted(tags_total), "pasos": pasos}


def analizar_xlsx(ruta):
    try:
        from openpyxl import load_workbook
        wb = load_workbook(ruta, read_only=True)
        hojas = []
        for ws in wb.worksheets:
            try:
                fila = next(ws.iter_rows(values_only=True, max_row=1))
            except StopIteration:
                fila = []
            hojas.append({"hoja": ws.title, "columnas": [str(c) for c in fila if c not in (None, "")]})
        return {"hojas": hojas}
    except Exception:
        return {"hojas": []}


def claves_config(ruta):
    claves = []
    try:
        with open(ruta, "r", encoding="utf-8", errors="replace") as f:
            for linea in f:
                s = linea.strip()
                if s and not s.startswith(("#", ";")) and "=" in s and not s.startswith("["):
                    claves.append(s.split("=", 1)[0].strip())
    except OSError:
        pass
    return claves


def patron_paso(texto):
    esc = re.escape(texto)
    return re.compile("^" + re.sub(r"\\\{[^}]*\\\}", ".+?", esc) + "$")


def main():
    archivos, aristas = [], []
    stats = {}
    for fw in FRAMEWORKS:
        fw_dir = os.path.join(RAIZ, fw)
        if not os.path.isdir(fw_dir):
            continue
        lista = []
        for base, dirs, nombres in os.walk(fw_dir):
            dirs[:] = sorted(d for d in dirs if d not in IGNORAR_DIRS)
            for n in sorted(nombres):
                if n in IGNORAR_ARCHIVOS:
                    continue
                ruta = os.path.join(base, n)
                rel = os.path.relpath(ruta, RAIZ).replace("\\", "/")
                ext = os.path.splitext(n)[1].lower()
                item = {
                    "id": rel, "fw": fw, "nombre": n, "ext": ext,
                    "bytes": os.path.getsize(ruta),
                    "capa": capa_de(os.path.relpath(ruta, fw_dir)),
                    "lineas": contar_lineas(ruta) if ext in EXT_TEXTO else 0,
                }
                if ext == ".py":
                    item.update(analizar_python(ruta, fw_dir))
                elif ext == ".feature":
                    item.update(analizar_feature(ruta))
                elif ext == ".xlsx":
                    item.update(analizar_xlsx(ruta))
                elif ext in (".ini", ".properties"):
                    item["claves"] = claves_config(ruta)
                lista.append(item)

        # aristas import
        for it in lista:
            for destino in it.get("imports", []):
                aristas.append({"de": it["id"], "a": destino, "tipo": "import"})

        # aristas feature -> steps (coincidencia de texto)
        pasos_def = []
        for it in lista:
            for s in it.get("steps", []):
                pasos_def.append((patron_paso(s["texto"]), it["id"]))
        for it in lista:
            if it["ext"] != ".feature":
                continue
            usados = set()
            for p in it["pasos"]:
                texto = re.sub(r"<[^>]*>", "1", p["texto"])
                for patron, steps_id in pasos_def:
                    if patron.match(texto):
                        usados.add(steps_id)
                        break
            for sid in sorted(usados):
                aristas.append({"de": it["id"], "a": sid, "tipo": "feature"})

        py = [i for i in lista if i["ext"] == ".py"]
        feats = [i for i in lista if i["ext"] == ".feature"]
        stats[fw] = {
            "archivos": len(lista),
            "python": len(py),
            "lineas_py": sum(i["lineas"] for i in py),
            "features": len(feats),
            "escenarios": sum(len(i["escenarios"]) for i in feats),
            "pasos_definidos": sum(len(i.get("steps", [])) for i in py),
            "clases_page": sum(len(i.get("clases", [])) for i in py if i["capa"] == "pages"),
            "funciones": sum(len(i.get("funciones", [])) + sum(len(c["metodos"]) for c in i.get("clases", [])) for i in py),
            "hojas_excel": sum(len(i.get("hojas", [])) for i in lista if i["ext"] == ".xlsx"),
            "por_capa": {},
        }
        for i in lista:
            stats[fw]["por_capa"][i["capa"]] = stats[fw]["por_capa"].get(i["capa"], 0) + 1
        archivos.extend(lista)

    # 'importado_por'
    por_id = {a["id"]: a for a in archivos}
    for ar in aristas:
        if ar["a"] in por_id:
            por_id[ar["a"]].setdefault("usado_por", []).append(ar["de"])

    datos = {
        "generado": datetime.now().strftime("%d/%m/%Y %H:%M"),
        "raiz": "E:\\FW",
        "archivos": archivos,
        "aristas": [a for a in aristas if a["a"] in por_id],
        "stats": stats,
    }
    os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
    with open(SALIDA, "w", encoding="utf-8") as f:
        f.write("window.ARCH_DATA = ")
        json.dump(datos, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print(f"Generado {SALIDA}")
    for fw, s in stats.items():
        print(f"  {fw}: {s['archivos']} archivos, {s['python']} .py ({s['lineas_py']} líneas), "
              f"{s['features']} features / {s['escenarios']} escenarios, {s['pasos_definidos']} pasos, "
              f"{len(datos['aristas'])} aristas totales")


if __name__ == "__main__":
    sys.exit(main())
