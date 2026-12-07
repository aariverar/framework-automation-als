window.ARCH_DATA = {
 "generado": "07/12/2026 09:46",
 "raiz": "E:\\FW",
 "archivos": [
  {
   "id": "API/.gitignore",
   "fw": "API",
   "nombre": ".gitignore",
   "ext": "",
   "bytes": 90,
   "capa": "config",
   "lineas": 0
  },
  {
   "id": "API/azure-pipelines.yml",
   "fw": "API",
   "nombre": "azure-pipelines.yml",
   "ext": ".yml",
   "bytes": 1610,
   "capa": "config",
   "lineas": 61
  },
  {
   "id": "API/behave.ini",
   "fw": "API",
   "nombre": "behave.ini",
   "ext": ".ini",
   "bytes": 80,
   "capa": "config",
   "lineas": 4,
   "claves": [
    "default_tags",
    "format",
    "paths"
   ]
  },
  {
   "id": "API/requirements.txt",
   "fw": "API",
   "nombre": "requirements.txt",
   "ext": ".txt",
   "bytes": 195,
   "capa": "config",
   "lineas": 11
  },
  {
   "id": "API/src/test/config/delete_folders.py",
   "fw": "API",
   "nombre": "delete_folders.py",
   "ext": ".py",
   "bytes": 380,
   "capa": "library",
   "lineas": 13,
   "clases": [],
   "funciones": [
    {
     "nombre": "delete_folders",
     "linea": 3
    }
   ],
   "imports": [],
   "steps": []
  },
  {
   "id": "API/src/test/features/api_test.feature",
   "fw": "API",
   "nombre": "api_test.feature",
   "ext": ".feature",
   "bytes": 523,
   "capa": "feature",
   "lineas": 19,
   "escenarios": [
    {
     "nombre": "Api Test \"<datos>\"",
     "tags": [
      "@test1",
      "@Prueba"
     ]
    }
   ],
   "tags": [
    "@Prueba",
    "@test1"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "se lee el endpoint y lo headers del excel \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "cuando envio un request al endpoint \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "se valida el estado del response con el esperado del excel \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "el response debe contener el contenido esperado del excel \"<datos>\""
    }
   ]
  },
  {
   "id": "API/src/test/features/environment.py",
   "fw": "API",
   "nombre": "environment.py",
   "ext": ".py",
   "bytes": 4798,
   "capa": "hooks",
   "lineas": 139,
   "clases": [],
   "funciones": [
    {
     "nombre": "get_data",
     "linea": 12
    },
    {
     "nombre": "before_all",
     "linea": 15
    },
    {
     "nombre": "after_all",
     "linea": 27
    },
    {
     "nombre": "before_feature",
     "linea": 63
    },
    {
     "nombre": "after_feature",
     "linea": 69
    },
    {
     "nombre": "before_scenario",
     "linea": 75
    },
    {
     "nombre": "after_scenario",
     "linea": 89
    },
    {
     "nombre": "before_step",
     "linea": 118
    },
    {
     "nombre": "after_step",
     "linea": 123
    }
   ],
   "imports": [
    "API/src/test/library/excel_reader.py",
    "API/src/test/library/util_api.py",
    "API/src/test/library/utils.py",
    "API/src/test/library/variables.py"
   ],
   "steps": []
  },
  {
   "id": "API/src/test/features/steps/api_steps.py",
   "fw": "API",
   "nombre": "api_steps.py",
   "ext": ".py",
   "bytes": 12277,
   "capa": "steps",
   "lineas": 235,
   "clases": [],
   "funciones": [
    {
     "nombre": "get_data",
     "linea": 10
    },
    {
     "nombre": "step_given_api_endpoint",
     "linea": 14
    },
    {
     "nombre": "step_when_send_request",
     "linea": 51
    },
    {
     "nombre": "step_then_response_status_code",
     "linea": 136
    },
    {
     "nombre": "step_then_response_contains_expected_content",
     "linea": 163
    },
    {
     "nombre": "convert_headers_to_dict",
     "linea": 211
    },
    {
     "nombre": "pretty_print_headers",
     "linea": 215
    },
    {
     "nombre": "pretty_print_xml",
     "linea": 222
    },
    {
     "nombre": "pretty_print_xml2",
     "linea": 230
    }
   ],
   "imports": [
    "API/src/test/library/excel_reader.py",
    "API/src/test/library/word_generate.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "se lee el endpoint y lo headers del excel \"{datos}\"",
     "linea": 14
    },
    {
     "tipo": "when",
     "texto": "cuando envio un request al endpoint \"{datos}\"",
     "linea": 51
    },
    {
     "tipo": "then",
     "texto": "se valida el estado del response con el esperado del excel \"{datos}\"",
     "linea": 136
    },
    {
     "tipo": "then",
     "texto": "el response debe contener el contenido esperado del excel \"{datos}\"",
     "linea": 163
    }
   ],
   "usado_por": [
    "API/src/test/features/api_test.feature"
   ]
  },
  {
   "id": "API/src/test/library/excel_reader.py",
   "fw": "API",
   "nombre": "excel_reader.py",
   "ext": ".py",
   "bytes": 997,
   "capa": "library",
   "lineas": 32,
   "clases": [],
   "funciones": [
    {
     "nombre": "data",
     "linea": 4
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "API/src/test/features/environment.py",
    "API/src/test/features/steps/api_steps.py"
   ]
  },
  {
   "id": "API/src/test/library/report_html.py",
   "fw": "API",
   "nombre": "report_html.py",
   "ext": ".py",
   "bytes": 645,
   "capa": "library",
   "lineas": 13,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": []
  },
  {
   "id": "API/src/test/library/util_api.py",
   "fw": "API",
   "nombre": "util_api.py",
   "ext": ".py",
   "bytes": 1994,
   "capa": "library",
   "lineas": 60,
   "clases": [
    {
     "nombre": "UTIL_API",
     "linea": 7,
     "metodos": [
      "capture_screenshot",
      "obtener_contraseña_desde_json",
      "obtener_confirmacion_desde_json",
      "obtener_confirmacion_desde_json_3",
      "save_excel_locally",
      "get_next_id"
     ]
    }
   ],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "API/src/test/features/environment.py"
   ]
  },
  {
   "id": "API/src/test/library/utils.py",
   "fw": "API",
   "nombre": "utils.py",
   "ext": ".py",
   "bytes": 10313,
   "capa": "library",
   "lineas": 243,
   "clases": [],
   "funciones": [
    {
     "nombre": "generate_html_for_all_features",
     "linea": 9
    },
    {
     "nombre": "generate_html_for_each_feature",
     "linea": 38
    },
    {
     "nombre": "process_data_json",
     "linea": 62
    },
    {
     "nombre": "count_total_scenarios_and_steps",
     "linea": 132
    },
    {
     "nombre": "create_report_folder",
     "linea": 152
    },
    {
     "nombre": "sum_durations_and_average_duration",
     "linea": 174
    },
    {
     "nombre": "modify_json_with_message",
     "linea": 192
    },
    {
     "nombre": "json_to_junit",
     "linea": 209
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "API/src/test/features/environment.py"
   ]
  },
  {
   "id": "API/src/test/library/variables.py",
   "fw": "API",
   "nombre": "variables.py",
   "ext": ".py",
   "bytes": 650,
   "capa": "library",
   "lineas": 9,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "API/src/test/features/environment.py"
   ]
  },
  {
   "id": "API/src/test/library/word_generate.py",
   "fw": "API",
   "nombre": "word_generate.py",
   "ext": ".py",
   "bytes": 10839,
   "capa": "library",
   "lineas": 290,
   "clases": [],
   "funciones": [
    {
     "nombre": "crear_word_desde_plantilla",
     "linea": 24
    },
    {
     "nombre": "start_up_word",
     "linea": 49
    },
    {
     "nombre": "guardarWord",
     "linea": 76
    },
    {
     "nombre": "crear_tabla_inicio",
     "linea": 86
    },
    {
     "nombre": "crear_tabla_response",
     "linea": 129
    },
    {
     "nombre": "crear_tabla_validacion",
     "linea": 188
    },
    {
     "nombre": "set_cell_text",
     "linea": 234
    },
    {
     "nombre": "colorRGB",
     "linea": 247
    },
    {
     "nombre": "colorStatus",
     "linea": 253
    },
    {
     "nombre": "generar_secuencia",
     "linea": 259
    },
    {
     "nombre": "generar_fecha",
     "linea": 266
    },
    {
     "nombre": "generar_hora",
     "linea": 272
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "API/src/test/features/steps/api_steps.py"
   ]
  },
  {
   "id": "API/src/test/resources/Plantilla.docx",
   "fw": "API",
   "nombre": "Plantilla.docx",
   "ext": ".docx",
   "bytes": 37309,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "API/src/test/resources/data/excel/test_data.xlsx",
   "fw": "API",
   "nombre": "test_data.xlsx",
   "ext": ".xlsx",
   "bytes": 13901,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Hoja1",
     "columnas": [
      "Ejecucion",
      "Iteracion",
      "Api",
      "Escenario",
      "Endpoint",
      "Headers",
      "Params",
      "Request Type",
      "Body",
      "Expected Status Code",
      "Expected Content_1",
      "Expected Content_2",
      "Expected Content_3",
      "Expected Content_4",
      "Expected Content_5",
      "Expected Content_6"
     ]
    }
   ]
  },
  {
   "id": "API/src/test/resources/log/log.xlsx",
   "fw": "API",
   "nombre": "log.xlsx",
   "ext": ".xlsx",
   "bytes": 15004,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Hoja1",
     "columnas": [
      "ID",
      "SCENARIO",
      "FECHA",
      "HORA",
      "TIMER",
      "ESTADO",
      "FRAMEWORK",
      "HOSTNAME"
     ]
    }
   ]
  },
  {
   "id": "API/src/test/resources/template/Plantilla2.docx",
   "fw": "API",
   "nombre": "Plantilla2.docx",
   "ext": ".docx",
   "bytes": 66368,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "API/src/test/resources/template/icon.ico",
   "fw": "API",
   "nombre": "icon.ico",
   "ext": ".ico",
   "bytes": 169901,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "API/src/test/resources/template/logo_tsoft.png",
   "fw": "API",
   "nombre": "logo_tsoft.png",
   "ext": ".png",
   "bytes": 44205,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "API/src/test/resources/template/main.js",
   "fw": "API",
   "nombre": "main.js",
   "ext": ".js",
   "bytes": 2912,
   "capa": "resources",
   "lineas": 61
  },
  {
   "id": "API/src/test/resources/template/overview-features.html",
   "fw": "API",
   "nombre": "overview-features.html",
   "ext": ".html",
   "bytes": 21887,
   "capa": "resources",
   "lineas": 513
  },
  {
   "id": "API/src/test/resources/template/report-feature.html",
   "fw": "API",
   "nombre": "report-feature.html",
   "ext": ".html",
   "bytes": 12917,
   "capa": "resources",
   "lineas": 195
  },
  {
   "id": "API/src/test/resources/template/style.css",
   "fw": "API",
   "nombre": "style.css",
   "ext": ".css",
   "bytes": 4349,
   "capa": "resources",
   "lineas": 250
  },
  {
   "id": "WEB/.gitignore",
   "fw": "WEB",
   "nombre": ".gitignore",
   "ext": "",
   "bytes": 74,
   "capa": "config",
   "lineas": 0
  },
  {
   "id": "WEB/README.md",
   "fw": "WEB",
   "nombre": "README.md",
   "ext": ".md",
   "bytes": 1523,
   "capa": "docs",
   "lineas": 42
  },
  {
   "id": "WEB/azure-pipelines.yml",
   "fw": "WEB",
   "nombre": "azure-pipelines.yml",
   "ext": ".yml",
   "bytes": 1654,
   "capa": "config",
   "lineas": 62
  },
  {
   "id": "WEB/behave.ini",
   "fw": "WEB",
   "nombre": "behave.ini",
   "ext": ".ini",
   "bytes": 184,
   "capa": "config",
   "lineas": 7,
   "claves": [
    "default_tags",
    "paths",
    "steps_dirs",
    "format"
   ]
  },
  {
   "id": "WEB/browser.properties",
   "fw": "WEB",
   "nombre": "browser.properties",
   "ext": ".properties",
   "bytes": 54,
   "capa": "config",
   "lineas": 4,
   "claves": [
    "browser",
    "headless",
    "log"
   ]
  },
  {
   "id": "WEB/database.ini",
   "fw": "WEB",
   "nombre": "database.ini",
   "ext": ".ini",
   "bytes": 251,
   "capa": "config",
   "lineas": 7,
   "claves": [
    "key_vault_name",
    "server_name",
    "database_name",
    "database_table_name",
    "secret_name_username",
    "secret_name_password"
   ]
  },
  {
   "id": "WEB/requirements.txt",
   "fw": "WEB",
   "nombre": "requirements.txt",
   "ext": ".txt",
   "bytes": 309,
   "capa": "config",
   "lineas": 16
  },
  {
   "id": "WEB/src/test/features/demoWeb.feature",
   "fw": "WEB",
   "nombre": "demoWeb.feature",
   "ext": ".feature",
   "bytes": 834,
   "capa": "feature",
   "lineas": 29,
   "escenarios": [
    {
     "nombre": "Registro Exitoso",
     "tags": [
      "@PruebaExcel1"
     ]
    },
    {
     "nombre": "Login Exitoso",
     "tags": [
      "@PruebaExcel2",
      "@Login"
     ]
    }
   ],
   "tags": [
    "@Login",
    "@PruebaExcel1",
    "@PruebaExcel2"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la web de OpenCart2 \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción Registro"
    },
    {
     "tipo": "when",
     "texto": "Usuario llena los datos de Registro con2 \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sus claves \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el registro correcto"
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa nuevamente a la web de OpenCart \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opcion Login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingesa su correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su contraseña \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el Login correcto"
    }
   ]
  },
  {
   "id": "WEB/src/test/features/environment.py",
   "fw": "WEB",
   "nombre": "environment.py",
   "ext": ".py",
   "bytes": 6002,
   "capa": "hooks",
   "lineas": 165,
   "clases": [],
   "funciones": [
    {
     "nombre": "before_all",
     "linea": 12
    },
    {
     "nombre": "after_all",
     "linea": 26
    },
    {
     "nombre": "navegador",
     "linea": 64
    },
    {
     "nombre": "before_scenario",
     "linea": 106
    },
    {
     "nombre": "after_scenario",
     "linea": 113
    },
    {
     "nombre": "before_step",
     "linea": 146
    },
    {
     "nombre": "after_step",
     "linea": 149
    }
   ],
   "imports": [
    "WEB/src/test/library/db_connection.py",
    "WEB/src/test/library/util_web.py",
    "WEB/src/test/library/utils.py",
    "WEB/src/test/library/variables.py",
    "WEB/src/test/library/word_generate.py"
   ],
   "steps": []
  },
  {
   "id": "WEB/src/test/features/steps/steps_login.py",
   "fw": "WEB",
   "nombre": "steps_login.py",
   "ext": ".py",
   "bytes": 1583,
   "capa": "steps",
   "lineas": 53,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 6
    },
    {
     "nombre": "step_impl",
     "linea": 19
    },
    {
     "nombre": "step_impl",
     "linea": 28
    },
    {
     "nombre": "step_impl",
     "linea": 37
    },
    {
     "nombre": "step_impl",
     "linea": 46
    }
   ],
   "imports": [
    "WEB/src/test/pages/pageDemoLogin.py",
    "WEB/src/test/pages/pageDemoRegistro.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa nuevamente a la web de OpenCart \"{datos}\"",
     "linea": 6
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opcion Login",
     "linea": 19
    },
    {
     "tipo": "when",
     "texto": "Usuario ingesa su correo \"{datos}\"",
     "linea": 28
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su contraseña \"{datos}\"",
     "linea": 37
    },
    {
     "tipo": "then",
     "texto": "Se verifica el Login correcto",
     "linea": 46
    }
   ],
   "usado_por": [
    "WEB/src/test/features/demoWeb.feature"
   ]
  },
  {
   "id": "WEB/src/test/features/steps/steps_registro.py",
   "fw": "WEB",
   "nombre": "steps_registro.py",
   "ext": ".py",
   "bytes": 1852,
   "capa": "steps",
   "lineas": 56,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 6
    },
    {
     "nombre": "step_impl",
     "linea": 17
    },
    {
     "nombre": "step_impl",
     "linea": 26
    },
    {
     "nombre": "step_impl",
     "linea": 36
    },
    {
     "nombre": "step_impl",
     "linea": 45
    }
   ],
   "imports": [
    "WEB/src/test/pages/pageDemoRegistro.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la web de OpenCart2 \"{datos}\"",
     "linea": 6
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción Registro",
     "linea": 17
    },
    {
     "tipo": "when",
     "texto": "Usuario llena los datos de Registro con2 \"{datos}\"",
     "linea": 26
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sus claves \"{datos}\"",
     "linea": 36
    },
    {
     "tipo": "then",
     "texto": "Se verifica el registro correcto",
     "linea": 45
    }
   ],
   "usado_por": [
    "WEB/src/test/features/demoWeb.feature"
   ]
  },
  {
   "id": "WEB/src/test/library/db_connection.py",
   "fw": "WEB",
   "nombre": "db_connection.py",
   "ext": ".py",
   "bytes": 2847,
   "capa": "library",
   "lineas": 78,
   "clases": [],
   "funciones": [
    {
     "nombre": "get_key_secrets",
     "linea": 9
    },
    {
     "nombre": "get_db_connection",
     "linea": 31
    },
    {
     "nombre": "save_to_db",
     "linea": 47
    }
   ],
   "imports": [
    "WEB/src/test/library/variables.py"
   ],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/environment.py"
   ]
  },
  {
   "id": "WEB/src/test/library/excel_reader.py",
   "fw": "WEB",
   "nombre": "excel_reader.py",
   "ext": ".py",
   "bytes": 997,
   "capa": "library",
   "lineas": 32,
   "clases": [],
   "funciones": [
    {
     "nombre": "data",
     "linea": 4
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/pages/pageDemoLogin.py",
    "WEB/src/test/pages/pageDemoRegistro.py"
   ]
  },
  {
   "id": "WEB/src/test/library/report_html.py",
   "fw": "WEB",
   "nombre": "report_html.py",
   "ext": ".py",
   "bytes": 731,
   "capa": "library",
   "lineas": 15,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": []
  },
  {
   "id": "WEB/src/test/library/util_web.py",
   "fw": "WEB",
   "nombre": "util_web.py",
   "ext": ".py",
   "bytes": 2844,
   "capa": "library",
   "lineas": 81,
   "clases": [
    {
     "nombre": "UTIL_WEB",
     "linea": 8,
     "metodos": [
      "resaltar",
      "capture_screenshot",
      "obtener_contraseña_desde_json",
      "obtener_confirmacion_desde_json",
      "obtener_confirmacion_desde_json_3",
      "save_excel_locally",
      "get_next_id"
     ]
    }
   ],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/environment.py",
    "WEB/src/test/pages/pageDemoLogin.py",
    "WEB/src/test/pages/pageDemoRegistro.py"
   ]
  },
  {
   "id": "WEB/src/test/library/utils.py",
   "fw": "WEB",
   "nombre": "utils.py",
   "ext": ".py",
   "bytes": 11895,
   "capa": "library",
   "lineas": 277,
   "clases": [],
   "funciones": [
    {
     "nombre": "generate_html_for_all_features",
     "linea": 9
    },
    {
     "nombre": "generate_html_for_each_feature",
     "linea": 38
    },
    {
     "nombre": "process_data_json",
     "linea": 62
    },
    {
     "nombre": "count_total_scenarios_and_steps",
     "linea": 141
    },
    {
     "nombre": "create_report_folder",
     "linea": 161
    },
    {
     "nombre": "sum_durations_and_average_duration",
     "linea": 185
    },
    {
     "nombre": "delete_screenshots_folder",
     "linea": 203
    },
    {
     "nombre": "modify_json_with_img",
     "linea": 208
    },
    {
     "nombre": "modify_json_with_img2",
     "linea": 221
    },
    {
     "nombre": "modify_json_behave",
     "linea": 231
    },
    {
     "nombre": "json_to_junit",
     "linea": 243
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/environment.py"
   ]
  },
  {
   "id": "WEB/src/test/library/variables.py",
   "fw": "WEB",
   "nombre": "variables.py",
   "ext": ".py",
   "bytes": 757,
   "capa": "library",
   "lineas": 12,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/environment.py",
    "WEB/src/test/library/db_connection.py"
   ]
  },
  {
   "id": "WEB/src/test/library/word_generate.py",
   "fw": "WEB",
   "nombre": "word_generate.py",
   "ext": ".py",
   "bytes": 6194,
   "capa": "library",
   "lineas": 185,
   "clases": [],
   "funciones": [
    {
     "nombre": "generate_word_from_table",
     "linea": 22
    },
    {
     "nombre": "start_up_word",
     "linea": 64
    },
    {
     "nombre": "copy_existent_word",
     "linea": 99
    },
    {
     "nombre": "add_image_to_word",
     "linea": 108
    },
    {
     "nombre": "send_text",
     "linea": 136
    },
    {
     "nombre": "borrar_word",
     "linea": 150
    },
    {
     "nombre": "end_to_word",
     "linea": 157
    },
    {
     "nombre": "generar_secuencia",
     "linea": 168
    },
    {
     "nombre": "generar_fecha",
     "linea": 175
    },
    {
     "nombre": "generar_hora",
     "linea": 181
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/environment.py",
    "WEB/src/test/pages/pageDemoLogin.py",
    "WEB/src/test/pages/pageDemoRegistro.py"
   ]
  },
  {
   "id": "WEB/src/test/pages/pageDemoLogin.py",
   "fw": "WEB",
   "nombre": "pageDemoLogin.py",
   "ext": ".py",
   "bytes": 4720,
   "capa": "pages",
   "lineas": 97,
   "clases": [
    {
     "nombre": "demoLogin",
     "linea": 8,
     "metodos": [
      "__init__",
      "get_data",
      "inicializarWord",
      "lecturaexcel",
      "lecturaexcel_escenario",
      "abrir_URL",
      "click_Login",
      "ingresaEmail",
      "ingresaClave",
      "verificarLogueo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "WEB/src/test/library/excel_reader.py",
    "WEB/src/test/library/util_web.py",
    "WEB/src/test/library/word_generate.py",
    "WEB/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/steps/steps_login.py"
   ]
  },
  {
   "id": "WEB/src/test/pages/pageDemoRegistro.py",
   "fw": "WEB",
   "nombre": "pageDemoRegistro.py",
   "ext": ".py",
   "bytes": 9012,
   "capa": "pages",
   "lineas": 182,
   "clases": [
    {
     "nombre": "demoRegistro",
     "linea": 7,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "abrir_URL",
      "ingresaNombre",
      "ingresaApellido",
      "ingresaEmail",
      "ingresaTelefono",
      "click_MyAccount",
      "click_Register",
      "click_Continue",
      "ingresaClave",
      "ingresaConfirmación",
      "click_Privacidad",
      "click_Continuar",
      "verificarRegistro"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "WEB/src/test/library/excel_reader.py",
    "WEB/src/test/library/util_web.py",
    "WEB/src/test/library/word_generate.py",
    "WEB/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "WEB/src/test/features/steps/steps_login.py",
    "WEB/src/test/features/steps/steps_registro.py"
   ]
  },
  {
   "id": "WEB/src/test/pages/Objects/excelObjects.py",
   "fw": "WEB",
   "nombre": "excelObjects.py",
   "ext": ".py",
   "bytes": 346,
   "capa": "objects",
   "lineas": 17,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "WEB/src/test/pages/pageDemoLogin.py",
    "WEB/src/test/pages/pageDemoRegistro.py"
   ]
  },
  {
   "id": "WEB/src/test/pages/Objects/wordObjects.py",
   "fw": "WEB",
   "nombre": "wordObjects.py",
   "ext": ".py",
   "bytes": 117,
   "capa": "objects",
   "lineas": 6,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": []
  },
  {
   "id": "WEB/src/test/resources/data/excel/Data.xlsx",
   "fw": "WEB",
   "nombre": "Data.xlsx",
   "ext": ".xlsx",
   "bytes": 11817,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Registro",
     "columnas": [
      "Ejecutar",
      "url",
      "nombre",
      "apellido",
      "correo",
      "telefono",
      "contraseña"
     ]
    },
    {
     "hoja": "Login",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "url",
      "correo",
      "contraseña"
     ]
    }
   ]
  },
  {
   "id": "WEB/src/test/resources/data/json/credentials.json",
   "fw": "WEB",
   "nombre": "credentials.json",
   "ext": ".json",
   "bytes": 205,
   "capa": "resources",
   "lineas": 11
  },
  {
   "id": "WEB/src/test/resources/log/log.xlsx",
   "fw": "WEB",
   "nombre": "log.xlsx",
   "ext": ".xlsx",
   "bytes": 6095,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Hoja1",
     "columnas": [
      "ID",
      "SCENARIO",
      "FECHA",
      "HORA",
      "TIMER",
      "ESTADO",
      "FRAMEWORK",
      "HOSTNAME"
     ]
    }
   ]
  },
  {
   "id": "WEB/src/test/resources/template/Plantilla2.docx",
   "fw": "WEB",
   "nombre": "Plantilla2.docx",
   "ext": ".docx",
   "bytes": 66339,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "WEB/src/test/resources/template_html/icon.ico",
   "fw": "WEB",
   "nombre": "icon.ico",
   "ext": ".ico",
   "bytes": 169901,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "WEB/src/test/resources/template_html/logo_tsoft.png",
   "fw": "WEB",
   "nombre": "logo_tsoft.png",
   "ext": ".png",
   "bytes": 44205,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "WEB/src/test/resources/template_html/main.js",
   "fw": "WEB",
   "nombre": "main.js",
   "ext": ".js",
   "bytes": 2912,
   "capa": "resources",
   "lineas": 61
  },
  {
   "id": "WEB/src/test/resources/template_html/overview-features.html",
   "fw": "WEB",
   "nombre": "overview-features.html",
   "ext": ".html",
   "bytes": 21879,
   "capa": "resources",
   "lineas": 513
  },
  {
   "id": "WEB/src/test/resources/template_html/report-feature.html",
   "fw": "WEB",
   "nombre": "report-feature.html",
   "ext": ".html",
   "bytes": 13660,
   "capa": "resources",
   "lineas": 200
  },
  {
   "id": "WEB/src/test/resources/template_html/style.css",
   "fw": "WEB",
   "nombre": "style.css",
   "ext": ".css",
   "bytes": 4359,
   "capa": "resources",
   "lineas": 245
  },
  {
   "id": "MOBILE/README.md",
   "fw": "MOBILE",
   "nombre": "README.md",
   "ext": ".md",
   "bytes": 2031,
   "capa": "docs",
   "lineas": 66
  },
  {
   "id": "MOBILE/behave.ini",
   "fw": "MOBILE",
   "nombre": "behave.ini",
   "ext": ".ini",
   "bytes": 192,
   "capa": "config",
   "lineas": 8,
   "claves": [
    "paths",
    "steps_dirs",
    "format",
    "color"
   ]
  },
  {
   "id": "MOBILE/database.properties",
   "fw": "MOBILE",
   "nombre": "database.properties",
   "ext": ".properties",
   "bytes": 164,
   "capa": "config",
   "lineas": 7,
   "claves": [
    "Ejecutar",
    "puerto",
    "hostname",
    "service_name",
    "name_username",
    "name_password"
   ]
  },
  {
   "id": "MOBILE/mobile.properties",
   "fw": "MOBILE",
   "nombre": "mobile.properties",
   "ext": ".properties",
   "bytes": 342,
   "capa": "config",
   "lineas": 9,
   "claves": [
    "dispositivo",
    "aplicacion",
    "log",
    "proyecto"
   ]
  },
  {
   "id": "MOBILE/requirements.txt",
   "fw": "MOBILE",
   "nombre": "requirements.txt",
   "ext": ".txt",
   "bytes": 6156,
   "capa": "config",
   "lineas": 323
  },
  {
   "id": "MOBILE/src/test/features/appApertura.feature",
   "fw": "MOBILE",
   "nombre": "appApertura.feature",
   "ext": ".feature",
   "bytes": 1226,
   "capa": "feature",
   "lineas": 24,
   "escenarios": [
    {
     "nombre": "Apertura de Cuenta de clientes con DNI Mibanco APP",
     "tags": [
      "@NCD_AperturaCta_DNI",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-AperturaCta"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_AperturaCta_DNI",
    "@pg-AperturaCta",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa a Abre tu cuenta de Ahorros aqui \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 1 \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Entiendo de la ventana modal \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta los terminos y condiciones y residencia fiscal \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 2"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae codigo de otp desde su correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar 2 \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de creacion de cuenta exitosa \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario ingresa a su correo outlook y da click en el ultimo correo recibido apertura \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de apertura de cuenta \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appAperturaNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appAperturaNoHappy.feature",
   "ext": ".feature",
   "bytes": 1251,
   "capa": "feature",
   "lineas": 29,
   "escenarios": [
    {
     "nombre": "Validar que solo se permita realizar la apertura de una cuenta ahorro por dia",
     "tags": [
      "@NHP",
      "@AperturaNHP",
      "@xc-DataNoHappy",
      "@pg-AperturaCta"
     ]
    },
    {
     "nombre": "Validar que no permita aperturar cuenta con Cliente CE",
     "tags": [
      "@NHP",
      "@AperturaCENHP",
      "@xc-DataNoHappy",
      "@pg-AperturaCta"
     ]
    }
   ],
   "tags": [
    "@AperturaCENHP",
    "@AperturaNHP",
    "@NHP",
    "@pg-AperturaCta",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa a Abre tu cuenta de Ahorros aqui \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 1 \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el modal \"Superaste el numero maximo de aperturas de cuentas diaras\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa a Abre tu cuenta de Ahorros aqui \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 1 \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el modal \"acércate a las agencia más cercana\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appCancelacion.feature",
   "fw": "MOBILE",
   "nombre": "appCancelacion.feature",
   "ext": ".feature",
   "bytes": 921,
   "capa": "feature",
   "lineas": 21,
   "escenarios": [
    {
     "nombre": "Cancelacion de cuenta Mibanco APP",
     "tags": [
      "@NCD_CancelarCuenta2",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-CancelacionCta"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_CancelarCuenta2",
    "@pg-CancelacionCta",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta a cancelar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton de Cancelar Cuenta"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Si cancelar de la ventana modal"
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza la pantalla de confirmacion de cancelacion de cuenta"
    },
    {
     "tipo": "when",
     "texto": "Usuario de tap al boton confirmar"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar 2 \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la costancia de cancelacion de cuenta"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de cancelacion de cuenta \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appCancelacionNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appCancelacionNoHappy.feature",
   "ext": ".feature",
   "bytes": 984,
   "capa": "feature",
   "lineas": 26,
   "escenarios": [
    {
     "nombre": "Cancelacion de Cuenta - Validar no permita cancelar una cuenta Ahorro Facil",
     "tags": [
      "@NHP",
      "@CancelacionNHP1",
      "@xc-DataNoHappy",
      "@pg-CancelacionCta"
     ]
    },
    {
     "nombre": "Cancelacion de Cuenta - Validar no permita cancelar una cuenta con saldo",
     "tags": [
      "@NHP",
      "@CancelacionNHP2",
      "@xc-DataNoHappy",
      "@pg-CancelacionCta"
     ]
    }
   ],
   "tags": [
    "@CancelacionNHP1",
    "@CancelacionNHP2",
    "@NHP",
    "@pg-CancelacionCta",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta a cancelar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no puede cancelar una cuenta Ahorro Facil"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta a cancelar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton de Cancelar Cuenta"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Si cancelar de la ventana modal"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no puede cancelar una cuenta con saldo disponible"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appConsultaSaldosMovimientos.feature",
   "fw": "MOBILE",
   "nombre": "appConsultaSaldosMovimientos.feature",
   "ext": ".feature",
   "bytes": 7915,
   "capa": "feature",
   "lineas": 201,
   "escenarios": [
    {
     "nombre": "Validacion de Prelación de bienvenida tutorial y confirmar correo",
     "tags": [
      "@P",
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@Tutorial",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del listado de mis cuentas APP MiBanco",
     "tags": [
      "@P",
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@ListadoCuentas",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Modificar nombre de mi cuenta APP MiBanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@ModificarNombreCuenta",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Modificar nombre de un movimiento APP MiBanco",
     "tags": [
      "@P",
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@ModificarNombreMovimiento",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del detalle de la Cuenta APP Mibanco",
     "tags": [
      "@P",
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@DetalleCuenta",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del detalle del movimiento APP Mibanco",
     "tags": [
      "@P",
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@DetalleMovimiento",
      "@xc-Data_Regresion",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion de Prelación omit tutorial, sin correo y con oferta",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@Tutorial2",
      "@SquadLannister",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del listado de mi cuenta APP MiBanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@CardCuenta",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Modificar nombre de mi cuenta APP MiBanco y eliminar alias",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@ModificarNombreCuenta2",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Modificar nombre de un movimiento APP MiBanco y eliminar alias de un movimiento",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@ModificarNombreMovimiento2",
      "@SquadLannister",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del detalle de la Cuenta DPF APP Mibanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@DetalleCuentaDPF",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del detalle de la Cuenta CTS APP Mibanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@DetalleCuentaCTS",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion del detalle del movimiento APP Mibanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@DetalleMovimiento",
      "@SquadLannister",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "Validacion de cliente sin cuentas APP MiBanco",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@HP",
      "@SinCuentas",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "APP Mibanco Validacion del detalle de la Cuenta sin movimientos",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@NHP",
      "@SinMovimientos",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    },
    {
     "nombre": "APP Mibanco Validacion del detalle de la Cuenta CTS sin movimientos",
     "tags": [
      "@NCD_ConsultaSaldosMovimientos",
      "@NHP",
      "@SinMovimientosCTS",
      "@xc-Data",
      "@pg-ConsultasYMovimientos"
     ]
    }
   ],
   "tags": [
    "@A",
    "@CardCuenta",
    "@DetalleCuenta",
    "@DetalleCuentaCTS",
    "@DetalleCuentaDPF",
    "@DetalleMovimiento",
    "@HP",
    "@ListadoCuentas",
    "@ModificarNombreCuenta",
    "@ModificarNombreCuenta2",
    "@ModificarNombreMovimiento",
    "@ModificarNombreMovimiento2",
    "@NCD_ConsultaSaldosMovimientos",
    "@NHP",
    "@P",
    "@SinCuentas",
    "@SinMovimientos",
    "@SinMovimientosCTS",
    "@SquadLannister",
    "@Tutorial",
    "@Tutorial2",
    "@pg-ConsultasYMovimientos",
    "@xc-Data",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app tutorial \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el tutorial de bienvenida"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de confirmacion de correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el listado de sus cuentas en el HomePage"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre de su cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nuevo nombre actualizado de su cuenta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona un movimiento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre del movimiento \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nuevo nombre del movimiento actualizado"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir su numero de cuenta"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona un movimiento \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle del movimiento"
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir el detalle del movimiento"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app tutorial \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario omitira el tutorial de bienvenida"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de agregar correo"
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap en Lo haré después"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el banner de desembolso"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta por su nombre \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara su cuenta en el HomePage"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre de su cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el nuevo nombre actualizado de su cuenta"
    },
    {
     "tipo": "when",
     "texto": "Usuario borra el alías de la cuenta"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nombre original de la cuenta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona un movimiento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre del movimiento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el nuevo nombre del movimiento actualizado"
    },
    {
     "tipo": "when",
     "texto": "Usuario borra el alías del movimiento"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nombre original del movimiento"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir su numero de cuenta"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta DPF"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir su numero de cuenta"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta CTS"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona un movimiento \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle del movimiento"
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir el detalle del movimiento"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje para cliente sin cuentas"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje sin movimientos"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje sin movimientos en cuenta CTS"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appDesembolsoEAT.feature",
   "fw": "MOBILE",
   "nombre": "appDesembolsoEAT.feature",
   "ext": ".feature",
   "bytes": 1138,
   "capa": "feature",
   "lineas": 25,
   "escenarios": [
    {
     "nombre": "Desembolso Largo - EAT MiBanco APP",
     "tags": [
      "@NCD_Desembolso_EAT",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-DesembolsoEAT",
      "@prueba"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_Desembolso_EAT",
    "@pg-DesembolsoEAT",
    "@prueba",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario valida el banner de Desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al banner de Desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a desembolsar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el dia que desea pagar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el motivo del prestamo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario indica el numero de cuotas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap boton LO QUIERO"
    },
    {
     "tipo": "when",
     "texto": "Usuario elige si desea seguro o no \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona cuenta a desembolsar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente y valida informacion del desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC DesembolsoEAT"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar DesembolsoEAT"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia del desembolso"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appDesembolsoEATNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appDesembolsoEATNoHappy.feature",
   "ext": ".feature",
   "bytes": 1099,
   "capa": "feature",
   "lineas": 25,
   "escenarios": [
    {
     "nombre": "Desembolso Largo - Validar que no te permita realizar el desembolso si no aceptas los TYC.",
     "tags": [
      "@NHP",
      "@DesembolsoEARNHP",
      "@xc-DataNoHappy",
      "@pg-DesembolsoEAT"
     ]
    }
   ],
   "tags": [
    "@DesembolsoEARNHP",
    "@NHP",
    "@pg-DesembolsoEAT",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario valida el banner de Desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al banner de Desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a desembolsar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el dia que desea pagar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el motivo del prestamo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario indica el numero de cuotas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap boton LO QUIERO"
    },
    {
     "tipo": "when",
     "texto": "Usuario elige si desea seguro o no \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona cuenta a desembolsar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente y valida informacion del desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC DesembolsoEAT"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no pueda realizar el desembolso"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appDesembolsoURPI.feature",
   "fw": "MOBILE",
   "nombre": "appDesembolsoURPI.feature",
   "ext": ".feature",
   "bytes": 881,
   "capa": "feature",
   "lineas": 20,
   "escenarios": [
    {
     "nombre": "Desembolso Corto - Urpi MiBanco APP",
     "tags": [
      "@NCD_Desembolso_URPI",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-DesembolsoURPI",
      "@prueba"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_Desembolso_URPI",
    "@pg-DesembolsoURPI",
    "@prueba",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario valida el banner de Desembolso Urpi"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al banner de Desembolso"
    },
    {
     "tipo": "when",
     "texto": "Usuario elige si desea seguro o no Urpi \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona cuenta a desembolsar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente Urpi"
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC DesembolsoUrpi"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar DesembolsoEAT"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia del desembolso Urpi"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo desembolso Urpi \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appLogin.feature",
   "fw": "MOBILE",
   "nombre": "appLogin.feature",
   "ext": ".feature",
   "bytes": 3653,
   "capa": "feature",
   "lineas": 106,
   "escenarios": [
    {
     "nombre": "Login Correcto APP MiBanco",
     "tags": [
      "@NCD_Login",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login Correcto APP MiBanco - Primer Login",
     "tags": [
      "@NCD_Login1",
      "@HP",
      "@SquadLannister",
      "@Test",
      "@xc-Data",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login Correcto APP MiBanco Enrolamiento OTP",
     "tags": [
      "@NCD_Login_1era",
      "@HP",
      "@SquadLannister",
      "@EnrolamientoOTP",
      "@xc-Data",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login Correcto APP MiBanco - Segundo Login",
     "tags": [
      "@NCD_Login2",
      "@HP",
      "@SquadLannister",
      "@xc-Data",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente quiere visualizar su Token - Segundo Login",
     "tags": [
      "@VisualizarTokenActivo",
      "@SquadLannister",
      "@xc-Data",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente quiere ingresar a interoperabilidad - Segundo Login",
     "tags": [
      "@RedInteroperabilidad",
      "@SquadLannister",
      "@xc-Data",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login Correcto APP MiBanco - Desenrolamiento",
     "tags": [
      "@HP",
      "@SquadLannister",
      "@Desenrolamiento",
      "@xc-Data",
      "@pg-Login"
     ]
    }
   ],
   "tags": [
    "@Desenrolamiento",
    "@EnrolamientoOTP",
    "@HP",
    "@NCD_Login",
    "@NCD_Login1",
    "@NCD_Login2",
    "@NCD_Login_1era",
    "@RedInteroperabilidad",
    "@SquadLannister",
    "@Test",
    "@VisualizarTokenActivo",
    "@pg-Login",
    "@xc-Data",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "when",
     "texto": "valida identidad por correo electronico \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el login al APP MiBanco correcto \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el login al APP MiBanco correcto \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "when",
     "texto": "valida identidad por correo electronico \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el login al APP MiBanco correcto \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco 2 \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el login al APP MiBanco correcto \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login con token activo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Mi Token\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de visualizacion de token digital"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Transferir a celular\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica redirección al paso 1 - interoperabilidad"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "when",
     "texto": "Usuario se desenrola"
    },
    {
     "tipo": "then",
     "texto": "Se valida la limpieza de datos en la pantalla de Login"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appLoginNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appLoginNoHappy.feature",
   "ext": ".feature",
   "bytes": 13821,
   "capa": "feature",
   "lineas": 373,
   "escenarios": [
    {
     "nombre": "Login de un Cliente ingresando clave incorrecta",
     "tags": [
      "@LoginNHP",
      "@ClaveIncorrecta",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente no registrado en NCD",
     "tags": [
      "@LoginNHP",
      "@NoRegistrado",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente ajeno al banco",
     "tags": [
      "@LoginNHP",
      "@AjenoAlBanco",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por clave de internet",
     "tags": [
      "@LoginNHP",
      "@BloqueadoClaveInternet",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por clave pin",
     "tags": [
      "@LoginNHP",
      "@BloqueadoClavePIN",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente CE enrolamiento",
     "tags": [
      "@LoginNHP",
      "@LogueoCE",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente ingresando clave incorrecta - Primer Login",
     "tags": [
      "@ClaveIncorrecta",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente no registrado en NCD - Primer Login",
     "tags": [
      "@NoRegistrado",
      "@ACD",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente ajeno al banco - Primer Login",
     "tags": [
      "@AjenoAlBanco",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por clave de internet - Primer Login",
     "tags": [
      "@BloqueadoClaveInternet",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por clave pin",
     "tags": [
      "@BloqueadoClavePIN",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente CE enrolamiento",
     "tags": [
      "@LogueoCE",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con clave de internet menor a 8 digitos - Primer Login",
     "tags": [
      "@ClaveMenor8digitos",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con clave de internet vacia - Primer Login",
     "tags": [
      "@ClaveInternetVacia",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con documento vacio - Primer Login",
     "tags": [
      "@DocumentoVacio",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con Documento menor a 8 digitos - Primer Login",
     "tags": [
      "@DocMenor8digitos",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por OTP - Primer Login",
     "tags": [
      "@BloqueadoPorOtp",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente con tarjeta Cancelada - Bloqueada - Vencida - Primer Login",
     "tags": [
      "@TarjetaCancelada",
      "@SquadLannister",
      "@TarjetaBloqueada",
      "@TarjetaVencida",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente quiere contactactar con Mibanco - Primer Login",
     "tags": [
      "@RedireccionContactanos",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente quiere reporta que no es su cuenta con Mibanco - Segundo Login",
     "tags": [
      "@RedireccionReportarlo",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente DNI quiere visualizar su Token - Segundo Login",
     "tags": [
      "@VisualizarTokenInactivo",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente CE quiere visualizar su Token - Segundo Login",
     "tags": [
      "@VisualizarTokenInactivo2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente ingresando clave incorrecta - Segundo Login",
     "tags": [
      "@ClaveIncorrecta2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Cliente quiere contactactar con Mibanco - Segundo Login",
     "tags": [
      "@RedireccionContactanos2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con clave de internet menor a 8 digitos - Segundo Login",
     "tags": [
      "@ClaveMenor8digitos2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por OTP - Segundo Login",
     "tags": [
      "@BloqueadoPorOtp2",
      "@SquadLannister",
      "@DR",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login de un Cliente bloqueado por OTP - Segundo Login",
     "tags": [
      "@BloqueadoClavePIN2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con clave correcta de un Cliente bloqueado por clave de internet - Segundo Login",
     "tags": [
      "@BloqueadoClaveInternet2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    },
    {
     "nombre": "Login con clave de internet vacia - Segundo Login",
     "tags": [
      "@ClaveInternetVacia2",
      "@SquadLannister",
      "@xc-DataNoHappy",
      "@pg-Login"
     ]
    }
   ],
   "tags": [
    "@ACD",
    "@AjenoAlBanco",
    "@BloqueadoClaveInternet",
    "@BloqueadoClaveInternet2",
    "@BloqueadoClavePIN",
    "@BloqueadoClavePIN2",
    "@BloqueadoPorOtp",
    "@BloqueadoPorOtp2",
    "@ClaveIncorrecta",
    "@ClaveIncorrecta2",
    "@ClaveInternetVacia",
    "@ClaveInternetVacia2",
    "@ClaveMenor8digitos",
    "@ClaveMenor8digitos2",
    "@DR",
    "@DocMenor8digitos",
    "@DocumentoVacio",
    "@LoginNHP",
    "@LogueoCE",
    "@NoRegistrado",
    "@RedireccionContactanos",
    "@RedireccionContactanos2",
    "@RedireccionReportarlo",
    "@SquadLannister",
    "@TarjetaBloqueada",
    "@TarjetaCancelada",
    "@TarjetaVencida",
    "@VisualizarTokenInactivo",
    "@VisualizarTokenInactivo2",
    "@pg-Login",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Uy información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Superaste los intentos maximos para ingresar\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de derivacion a agencia"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Uy información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario se bloquea por 3 intentos fallidos de clave internet \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Superaste los intentos maximos para ingresar\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de derivacion a agencia"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"La clave de internet debe ser mayor a 8 dígitos de largo\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"Debe ingresar su clave de internet\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en input clave de internet"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"Debe ingresar su documento\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en input clave de internet"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"El documento debe tener entre 8 y 15 caracteres\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en icono contactanos"
    },
    {
     "tipo": "then",
     "texto": "Se redirecciona la llamada al número \"01 3199999\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"reportarlo\""
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"¿No eres tu?\""
    },
    {
     "tipo": "then",
     "texto": "Se redirecciona la llamada al número \"01 3199999\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Mi Token\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de activacion de token ingresando al APP"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Mi Token\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de activar token en agencia"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password incorrecta \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Uy información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en icono contactanos"
    },
    {
     "tipo": "then",
     "texto": "Se redirecciona la llamada al número \"01 3199999\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password menor \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"La clave de internet debe ser mayor a 8 dígitos de largo\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin \"<Datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se ha bloqueado por 3 intentos fallidos de clave internet - Segundo Login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Superaste los intentos maximos para ingresar\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar"
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"Debe ingresar su clave de internet\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appMiPerfil.feature",
   "fw": "MOBILE",
   "nombre": "appMiPerfil.feature",
   "ext": ".feature",
   "bytes": 3555,
   "capa": "feature",
   "lineas": 102,
   "escenarios": [
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@REGRESION",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarLPDP",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarsinLPDP",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarTelefono",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarCorreo",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarSinTelefono",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    },
    {
     "nombre": "Validacion de datos personales MiPerfil APP",
     "tags": [
      "@NCD_MiPerfil",
      "@HP",
      "@ValidarSinCorreo",
      "@xc-Data_Regresion",
      "@pg-MiPerfil"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_MiPerfil",
    "@REGRESION",
    "@ValidarCorreo",
    "@ValidarLPDP",
    "@ValidarSinCorreo",
    "@ValidarSinTelefono",
    "@ValidarTelefono",
    "@ValidarsinLPDP",
    "@pg-MiPerfil",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap a Cerrar Sesion \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida numero telefonico ofuscado"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida correo ofuscado"
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap a Cerrar Sesion \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara componente LPDP"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario NO visualizara componente LPDP"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida numero telefonico ofuscado"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida correo ofuscado"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida numero Agrega tu numero de celular en agencia"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida mensaje Ingresa tu correo electronico"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appModoConfirmacion.feature",
   "fw": "MOBILE",
   "nombre": "appModoConfirmacion.feature",
   "ext": ".feature",
   "bytes": 3284,
   "capa": "feature",
   "lineas": 72,
   "escenarios": [
    {
     "nombre": "Activacion modo de confirmacion por correo APP MiBanco",
     "tags": [
      "@NCD_ActivarEnvioOtp2",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-ActivarConfirmacion"
     ]
    },
    {
     "nombre": "Activacion modo de confirmacion por correo APP MiBanco",
     "tags": [
      "@NCD_ModoConfirmacion",
      "@NCD_ActivarEnvioOtp",
      "@HP",
      "@Test",
      "@xc-Data_Regresion",
      "@pg-ActivarConfirmacion"
     ]
    },
    {
     "nombre": "Activacion modo de confirmacion Token Digital APP MiBanco",
     "tags": [
      "@NCD_ModoConfirmacion",
      "@NCD_ActivarEnvioToken",
      "@HP",
      "@modoConfirmacionToken",
      "@xc-Data_Regresion",
      "@pg-ActivarConfirmacion"
     ]
    },
    {
     "nombre": "Actualizar modo de confirmacion de Token a Correo APP MiBanco",
     "tags": [
      "@NCD_ModoConfirmacion",
      "@NCD_CambioTokenOTP",
      "@HP",
      "@modoConfirmacionToken",
      "@xc-Data_Regresion",
      "@pg-ActivarConfirmacion"
     ]
    },
    {
     "nombre": "Actualizar modo de confirmacion de Correo a Token APP MiBanco",
     "tags": [
      "@NCD_ModoConfirmacion",
      "@NCD_CambioOTPToken",
      "@HP",
      "@modoConfirmacionToken",
      "@xc-Data_Regresion",
      "@pg-ActivarConfirmacion"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_ActivarEnvioOtp",
    "@NCD_ActivarEnvioOtp2",
    "@NCD_ActivarEnvioToken",
    "@NCD_CambioOTPToken",
    "@NCD_CambioTokenOTP",
    "@NCD_ModoConfirmacion",
    "@Test",
    "@modoConfirmacionToken",
    "@pg-ActivarConfirmacion",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el modo de confirmacion por correo"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el modo de confirmacion por correo"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la opción Activar"
    },
    {
     "tipo": "when",
     "texto": "Usuario activa su token digital"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por token"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion"
    },
    {
     "tipo": "when",
     "texto": "Usuario hace click en el modo de confirmacion por correo"
    },
    {
     "tipo": "when",
     "texto": "Usuario valida animación de validación con Token digital"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el modo de confirmacion por token"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por token"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appNotificaciones.feature",
   "fw": "MOBILE",
   "nombre": "appNotificaciones.feature",
   "ext": ".feature",
   "bytes": 4288,
   "capa": "feature",
   "lineas": 104,
   "escenarios": [
    {
     "nombre": "Cancelar la desactivacion de notificaciones Interoperativilidad APP Mibanco",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@CancelarDesactivacion",
      "@prueba",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Desactivar notificaciones Interoperativilidad APP Mibanco",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@DesactivarNotificaciones",
      "@prueba",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Activar notificaciones Interoperativilidad APP Mibanco",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@ActivarNotificaciones",
      "@prueba",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Activar notificaciones Interoperativilidad APP Mibanco",
     "tags": [
      "@NCD_Notificaciones2",
      "@HP",
      "@ActivarDesactivarNotificaciones",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Usuario sin correo no quiere agregar correo en notificaciones",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@LoHareDespuesNotificaciones",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Usuario CE sin correo en pantalla de notficaciones",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@CE_LoHareDespuesNotificaciones",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    },
    {
     "nombre": "Usuario no afiliado a interoperabilidad",
     "tags": [
      "@NCD_Notificaciones",
      "@HP",
      "@ClienteNoAfiliado",
      "@xc-Data",
      "@pg-Notificaciones"
     ]
    }
   ],
   "tags": [
    "@ActivarDesactivarNotificaciones",
    "@ActivarNotificaciones",
    "@CE_LoHareDespuesNotificaciones",
    "@CancelarDesactivacion",
    "@ClienteNoAfiliado",
    "@DesactivarNotificaciones",
    "@HP",
    "@LoHareDespuesNotificaciones",
    "@NCD_Notificaciones",
    "@NCD_Notificaciones2",
    "@pg-Notificaciones",
    "@prueba",
    "@xc-Data"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para desactivar notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en continuar recibiendo notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo activado"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para desactivar notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma apagar mis notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo desactivado"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para activar notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo activado"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para desactivar notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma apagar mis notificaciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el boton envio por correo desactivado"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para activar notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo activado"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de agregar correo"
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap en Lo haré después"
    },
    {
     "tipo": "then",
     "texto": "Se debe validar la redirección a la pantalla de consulta"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de agregar correo"
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap en Quiero agregar correo"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida mensaje Ingresa tu correo electronico"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara la pantalla para cliente no afiliado"
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appOlvideMiClave.feature",
   "fw": "MOBILE",
   "nombre": "appOlvideMiClave.feature",
   "ext": ".feature",
   "bytes": 2036,
   "capa": "feature",
   "lineas": 39,
   "escenarios": [
    {
     "nombre": "Cambio de clave exitoso en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave3",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave exitoso en APP MiBanco - Primer Login",
     "tags": [
      "@NCD_OlvideMiClave2",
      "@HP",
      "@SquadLannister",
      "@DR",
      "@xc-Data_Regresion",
      "@pg-OlvideMiClave"
     ]
    }
   ],
   "tags": [
    "@DR",
    "@HP",
    "@NCD_OlvideMiClave2",
    "@NCD_OlvideMiClave3",
    "@SquadLannister",
    "@pg-OlvideMiClave",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Verificar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones has creado con exito tu clave cambio_clave \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de cambio de clave \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Verificar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones has creado con exito tu clave cambio_clave \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de cambio de clave \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appOlvideMiClaveNoHappy.feature",
   "ext": ".feature",
   "bytes": 4169,
   "capa": "feature",
   "lineas": 87,
   "escenarios": [
    {
     "nombre": "Olvide mi clave fallido enviando datos incorrectos APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_DatosIncorrectos",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido luego de fallar 5 veces en clave PIN APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_BloquearPIN",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido con Tarjeta bloqueada en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_TarjetaBloqueada",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido con Tarjeta cancelada en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_TarjetaCancelada",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido con Tarjeta vencida en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_TarjetaVencida",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido de cliente CE sin correo en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_CEsinCorreo",
      "@CEsinCorreo",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    },
    {
     "nombre": "Olvide mi clave fallido de cliente bloqueado por OTP en APP MiBanco",
     "tags": [
      "@NCD_OlvideMiClave",
      "@NHP",
      "@SquadLannister",
      "@OC_BloqueoOTP",
      "@xc-DataNoHappy",
      "@pg-OlvideMiClave"
     ]
    }
   ],
   "tags": [
    "@CEsinCorreo",
    "@NCD_OlvideMiClave",
    "@NHP",
    "@OC_BloquearPIN",
    "@OC_BloqueoOTP",
    "@OC_CEsinCorreo",
    "@OC_DatosIncorrectos",
    "@OC_TarjetaBloqueada",
    "@OC_TarjetaCancelada",
    "@OC_TarjetaVencida",
    "@SquadLannister",
    "@pg-OlvideMiClave",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido"
    },
    {
     "tipo": "then",
     "texto": "Se validará el pop up Uy No tienes correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appPagoPrestamos.feature",
   "fw": "MOBILE",
   "nombre": "appPagoPrestamos.feature",
   "ext": ".feature",
   "bytes": 793,
   "capa": "feature",
   "lineas": 19,
   "escenarios": [
    {
     "nombre": "Pago Prestamos - APP Mibanco",
     "tags": [
      "@PagoPrestamos",
      "@xc-Data_Regresion",
      "@pg-PagoPrestamos",
      "@prueba"
     ]
    }
   ],
   "tags": [
    "@PagoPrestamos",
    "@pg-PagoPrestamos",
    "@prueba",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a opcion pagos"
    },
    {
     "tipo": "given",
     "texto": "Usuario selecionar pagar mis prestamos"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la opcion de pago \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar la cuenta para pagar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente PagoPrestamos"
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta Terminos y Condiciones PagoPrestamos"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a pagar mi Prestamo"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia del pago de prestamo"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo PagoPrestamos \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appRegistro.feature",
   "fw": "MOBILE",
   "nombre": "appRegistro.feature",
   "ext": ".feature",
   "bytes": 2632,
   "capa": "feature",
   "lineas": 51,
   "escenarios": [
    {
     "nombre": "Registro exitoso con Tarjeta en APP MiBanco",
     "tags": [
      "@NCD_Registro",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro exitoso con Tarjeta en APP MiBanco",
     "tags": [
      "@NCD_Registro2",
      "@HP",
      "@SquadLannister",
      "@DR",
      "@xc-Data_Regresion",
      "@pg-Registro"
     ]
    }
   ],
   "tags": [
    "@DR",
    "@HP",
    "@NCD_Registro",
    "@NCD_Registro2",
    "@SquadLannister",
    "@pg-Registro",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo registro\"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Siguiente \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta los terminos y condiciones y da click en el boton Aceptar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet registro\"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones te registraste exitosamente \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario ingresa a la app con la contraseña creada \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de registro del cliente en NCD \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo registro\"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Siguiente \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta los terminos y condiciones y da click en el boton Aceptar \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet registro\"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones te registraste exitosamente \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario ingresa a la app con la contraseña creada \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de registro del cliente en NCD \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appRegistroNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appRegistroNoHappy.feature",
   "ext": ".feature",
   "bytes": 5056,
   "capa": "feature",
   "lineas": 106,
   "escenarios": [
    {
     "nombre": "Registro fallido enviando datos incorrectos APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_DatosIncorrectos",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido luego de fallar 5 veces en clave PIN APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_BloquearPIN",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido con Tarjeta bloqueada en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_TarjetaBloqueada",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido con Tarjeta cancelada en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_TarjetaCancelada",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido con Tarjeta vencida en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_TarjetaVencida",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido de cliente ya registrado en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_ClienteRegistrado",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido de cliente CE sin correo en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_CEsinCorreo",
      "@CEsinCorreo",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    },
    {
     "nombre": "Registro fallido de cliente bloqueado por OTP en APP MiBanco",
     "tags": [
      "@NCD_RegistroNHP",
      "@SquadLannister",
      "@R_BloqueoOTP",
      "@xc-DataNoHappy",
      "@pg-Registro"
     ]
    }
   ],
   "tags": [
    "@CEsinCorreo",
    "@NCD_RegistroNHP",
    "@R_BloquearPIN",
    "@R_BloqueoOTP",
    "@R_CEsinCorreo",
    "@R_ClienteRegistrado",
    "@R_DatosIncorrectos",
    "@R_TarjetaBloqueada",
    "@R_TarjetaCancelada",
    "@R_TarjetaVencida",
    "@SquadLannister",
    "@pg-Registro",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin - Registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Se validará el pop up Uy No tienes correo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP Mibanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP - Registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate"
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido"
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasCuentasPropias.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasCuentasPropias.feature",
   "ext": ".feature",
   "bytes": 1397,
   "capa": "feature",
   "lineas": 37,
   "escenarios": [
    {
     "nombre": "Transferencias exitosa entre cuentas propias Mibanco APP",
     "tags": [
      "@NCD_TransferenciaCuentasPropias",
      "@NCD_HAPPY_PATH",
      "@xc-Data_Regresion",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    }
   ],
   "tags": [
    "@NCD_HAPPY_PATH",
    "@NCD_TransferenciaCuentasPropias",
    "@pg-TransferenciaEntreMisCuentas",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transfPropias \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencia Propia \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton transferir \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia entre mis cuentas en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasCuentasPropiasNoHappy.feature",
   "ext": ".feature",
   "bytes": 3669,
   "capa": "feature",
   "lineas": 78,
   "escenarios": [
    {
     "nombre": "Transferencias exitosa entre cuentas propias - validacion menos del limite minimo",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@LimiteMinimo",
      "@xc-DataNoHappy",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    },
    {
     "nombre": "Transferencias exitosa entre cuentas propias - validacion monto vacio",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@MontoVacioTP",
      "@xc-DataNoHappy",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    },
    {
     "nombre": "Transferencias exitosa entre cuentas propias - Excede el saldo disponible",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@ExcedeSaldoTP",
      "@xc-DataNoHappy",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    },
    {
     "nombre": "Transferencias Propias Bloqueo Tipo S",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@TransPropiasCuentaBloqueada",
      "@xc-DataNoHappy",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    },
    {
     "nombre": "Transferencias Propias Bloqueo Diferente a Tipo S",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@TransPropiasCuentaBloqueada2",
      "@xc-DataNoHappy",
      "@pg-TransferenciaEntreMisCuentas"
     ]
    }
   ],
   "tags": [
    "@ExcedeSaldoTP",
    "@LimiteMinimo",
    "@MontoVacioTP",
    "@NHP",
    "@TransPropiasCuentaBloqueada",
    "@TransPropiasCuentaBloqueada2",
    "@TransfCPNHP",
    "@pg-TransferenciaEntreMisCuentas",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"el monto debe ser mayor o igual a\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"Debe ingresar un monto\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"El monto a transferir excede el saldo disponible\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no se haya podido realizar la transferencia"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no se haya podido realizar la transferencia"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrasCuentas.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrasCuentas.feature",
   "ext": ".feature",
   "bytes": 1594,
   "capa": "feature",
   "lineas": 39,
   "escenarios": [
    {
     "nombre": "Transferencias exitosa a otras cuentas Mibanco APP",
     "tags": [
      "@NCD_TransferenciaOtrasCuentas2",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciasOtrasCuentas"
     ]
    }
   ],
   "tags": [
    "@HP",
    "@NCD_TransferenciaOtrasCuentas2",
    "@pg-TransferenciasOtrasCuentas",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencia \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otras cuentas en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrasCuentasNoHappy.feature",
   "ext": ".feature",
   "bytes": 6358,
   "capa": "feature",
   "lineas": 127,
   "escenarios": [
    {
     "nombre": "Transferencias a otras cuentas - validacion menos del limite minimo",
     "tags": [
      "@NHP",
      "@TransfOCNHP",
      "@LimiteMinimo2",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias a otras cuentas - validacion más del limite maximo",
     "tags": [
      "@NHP",
      "@TransfOCNHP",
      "@LimiteMaximo",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias a otras cuentas - validacion monto vacio",
     "tags": [
      "@NHP",
      "@TransfOCNHP",
      "@MontoVacioTO",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias a otras cuentas - validar OTP erroneo",
     "tags": [
      "@NHP",
      "@TransfOCNHP",
      "@OtpErroneo",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias a otras cuentas - Excede el saldo disponible",
     "tags": [
      "@NHP",
      "@TransfOCNHP",
      "@ExcedeSaldoTOC",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias Terceros MIBANCO - Desde Cuenta Bloqueo Tipo S",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@TransOtrasCuentaBloqueada",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    },
    {
     "nombre": "Transferencias Terceros MIBANCO - Hacia Cuenta Bloqueo diferente a tipo S",
     "tags": [
      "@NHP",
      "@TransfCPNHP",
      "@TransOtrasCuentaBloqueadaDif",
      "@xc-DataNoHappy",
      "@pg-TransferenciasOtrasCuentas"
     ]
    }
   ],
   "tags": [
    "@ExcedeSaldoTOC",
    "@LimiteMaximo",
    "@LimiteMinimo2",
    "@MontoVacioTO",
    "@NHP",
    "@OtpErroneo",
    "@TransOtrasCuentaBloqueada",
    "@TransOtrasCuentaBloqueadaDif",
    "@TransfCPNHP",
    "@TransfOCNHP",
    "@pg-TransferenciasOtrasCuentas",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa menos del monto minimo a transferir \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"el monto debe ser mayor o igual a\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa menos del monto minimo a transferir \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"el monto debe ser menor o igual a\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa menos del monto minimo a transferir \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"Debe ingresar un monto\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencia \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa codigo otp erroneo y da tap en el boton validar"
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"codigo ingresado no es valido\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"El monto a transferir excede el saldo disponible\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"No se peude realizar transferencias.\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transferencias_otras_cuentas \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"No se peude realizar transferencias.\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCI.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrosBancosCCI.feature",
   "ext": ".feature",
   "bytes": 2373,
   "capa": "feature",
   "lineas": 46,
   "escenarios": [
    {
     "nombre": "Transferencias exitosa a otros bancos CCI Mibanco APP",
     "tags": [
      "@NCD_TRANSF_CCI",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciaOtrosBancosCCI"
     ]
    },
    {
     "nombre": "Transferencias Acumulativas de 15000 soles exitosa a otros bancos CCI Mibanco APP",
     "tags": [
      "@CCI_ACUMULATIVAS",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciaOtrosBancosCCI"
     ]
    },
    {
     "nombre": "Transferencias Acumulativas de 5000 dolares exitosa a otros bancos CCI Mibanco APP",
     "tags": [
      "@CCI_ACUMULATIVADOLAR",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciaOtrosBancosCCI"
     ]
    }
   ],
   "tags": [
    "@CCI_ACUMULATIVADOLAR",
    "@CCI_ACUMULATIVAS",
    "@HP",
    "@NCD_TRANSF_CCI",
    "@pg-TransferenciaOtrosBancosCCI",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de CCI destino \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar transferencia inmediata"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cci \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencias_cci \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC de la transferencias_cci"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cci \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos cci en el correo \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario realizo \"2\" transferencias de \"6000\" \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario realiza la 3era transferencia de \"3000\" \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cci \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos cci en el correo \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario realizo \"2\" transferencias de \"2000\" \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario realiza la 3era transferencia de \"1000\" \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cci \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos cci en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrosBancosCCINoHappy.feature",
   "ext": ".feature",
   "bytes": 1461,
   "capa": "feature",
   "lineas": 29,
   "escenarios": [
    {
     "nombre": "Transferencias a otros bancos - validacion menos del limite minimo",
     "tags": [
      "@REG",
      "@CCI_MONTOMIN",
      "@HP",
      "@xc-DataNoHappy",
      "@pg-TransferenciaOtrosBancosCCI"
     ]
    },
    {
     "nombre": "Transferencias a otros bancos - validacion más del limite máximo",
     "tags": [
      "@REG",
      "@CCI_MONTOSUP",
      "@HP",
      "@xc-DataNoHappy",
      "@pg-TransferenciaOtrosBancosCCI"
     ]
    }
   ],
   "tags": [
    "@CCI_MONTOMIN",
    "@CCI_MONTOSUP",
    "@HP",
    "@REG",
    "@pg-TransferenciaOtrosBancosCCI",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de CCI destino \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar transferencia inmediata"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cci \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error validacion monto menor limite minimo"
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de CCI destino \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar transferencia inmediata"
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cci \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error validacion monto mayor limite maximo"
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrosBancosCel.feature",
   "ext": ".feature",
   "bytes": 1640,
   "capa": "feature",
   "lineas": 34,
   "escenarios": [
    {
     "nombre": "Transferencias exitosa a otras bancos celular Mibanco APP",
     "tags": [
      "@NCD_TRANSF_CEL",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciaOtrosBancosCel"
     ]
    },
    {
     "nombre": "Transferencias Acumulativas de 15000 soles exitosa a otros bancos por celular Mibanco APP",
     "tags": [
      "@CEL_ACUMULATIVAS",
      "@HP",
      "@xc-Data_Regresion",
      "@pg-TransferenciaOtrosBancosCel"
     ]
    }
   ],
   "tags": [
    "@CEL_ACUMULATIVAS",
    "@HP",
    "@NCD_TRANSF_CEL",
    "@pg-TransferenciaOtrosBancosCel",
    "@xc-Data_Regresion"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos con Celular"
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de contacto \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cel \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencias_cel \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC de la transferencias_cel"
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cel \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos con celular en el correo \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "given",
     "texto": "Usuario realizo \"1\" transferencias de \"14000\" \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario realiza \"2\" transferencias de \"500\" Cel \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos con celular en el correo \"<datos>\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/appTransferenciasOtrosBancosCelNoHappy.feature",
   "fw": "MOBILE",
   "nombre": "appTransferenciasOtrosBancosCelNoHappy.feature",
   "ext": ".feature",
   "bytes": 634,
   "capa": "feature",
   "lineas": 12,
   "escenarios": [
    {
     "nombre": "Transferencias Acumulativas Celular - Más de 15000",
     "tags": [
      "@CEL_ACUMULATIVASNH",
      "@HP",
      "@xc-DataNoHappy",
      "@pg-TransferenciaOtrosBancosCel"
     ]
    }
   ],
   "tags": [
    "@CEL_ACUMULATIVASNH",
    "@HP",
    "@pg-TransferenciaOtrosBancosCel",
    "@xc-DataNoHappy"
   ],
   "pasos": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"<datos>\""
    },
    {
     "tipo": "when",
     "texto": "Usuario intenta transferir excendiendo el monto máximo \"1.00\" Cel \"<datos>\""
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"Alcanzaste el monto máximo diario de transferencias\""
    }
   ]
  },
  {
   "id": "MOBILE/src/test/features/environment.py",
   "fw": "MOBILE",
   "nombre": "environment.py",
   "ext": ".py",
   "bytes": 9738,
   "capa": "hooks",
   "lineas": 234,
   "clases": [],
   "funciones": [
    {
     "nombre": "ini_mobile",
     "linea": 25
    },
    {
     "nombre": "config_mobile",
     "linea": 65
    },
    {
     "nombre": "config_Aplicacion",
     "linea": 70
    },
    {
     "nombre": "before_all",
     "linea": 75
    },
    {
     "nombre": "before_scenario",
     "linea": 102
    },
    {
     "nombre": "after_scenario",
     "linea": 144
    },
    {
     "nombre": "after_all",
     "linea": 188
    },
    {
     "nombre": "before_step",
     "linea": 215
    },
    {
     "nombre": "after_step",
     "linea": 218
    }
   ],
   "imports": [
    "MOBILE/src/test/library/config_mobile.py",
    "MOBILE/src/test/library/db_connection.py",
    "MOBILE/src/test/library/storage_connection.py",
    "MOBILE/src/test/library/utils.py",
    "MOBILE/src/test/library/variables.py",
    "MOBILE/src/test/library/word_generate.py"
   ],
   "steps": []
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoAperturaCta.py",
   "ext": ".py",
   "bytes": 5474,
   "capa": "steps",
   "lineas": 120,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 11
    },
    {
     "nombre": "step_impl",
     "linea": 17
    },
    {
     "nombre": "step_impl",
     "linea": 23
    },
    {
     "nombre": "step_impl",
     "linea": 29
    },
    {
     "nombre": "step_impl",
     "linea": 35
    },
    {
     "nombre": "step_impl",
     "linea": 50
    },
    {
     "nombre": "step_impl",
     "linea": 57
    },
    {
     "nombre": "step_impl",
     "linea": 64
    },
    {
     "nombre": "step_impl",
     "linea": 79
    },
    {
     "nombre": "step_impl",
     "linea": 86
    },
    {
     "nombre": "step_impl",
     "linea": 100
    },
    {
     "nombre": "step_impl",
     "linea": 113
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario ingresa a Abre tu cuenta de Ahorros aqui \"{datos}\"",
     "linea": 11
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de cuenta \"{datos}\"",
     "linea": 17
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda \"{datos}\"",
     "linea": 23
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 1 \"{datos}\"",
     "linea": 29
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Entiendo de la ventana modal \"{datos}\"",
     "linea": 35
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta los terminos y condiciones y residencia fiscal \"{datos}\"",
     "linea": 50
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton Abrir cuenta del paso 2",
     "linea": 57
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae codigo de otp desde su correo \"{datos}\"",
     "linea": 64
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar 2 \"{datos}\"",
     "linea": 79
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de creacion de cuenta exitosa \"{datos}\"",
     "linea": 86
    },
    {
     "tipo": "then",
     "texto": "Usuario ingresa a su correo outlook y da click en el ultimo correo recibido apertura \"{datos}\"",
     "linea": 100
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de apertura de cuenta \"{datos}\"",
     "linea": 113
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appApertura.feature",
    "MOBILE/src/test/features/appAperturaNoHappy.feature",
    "MOBILE/src/test/features/appCancelacion.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoAperturaNoHappy.py",
   "ext": ".py",
   "bytes": 1671,
   "capa": "steps",
   "lineas": 39,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 12
    },
    {
     "nombre": "step_impl",
     "linea": 29
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "then",
     "texto": "Usuario visualizara el modal \"Superaste el numero maximo de aperturas de cuentas diaras\"",
     "linea": 12
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el modal \"acércate a las agencia más cercana\"",
     "linea": 29
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appAperturaNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoCancelacionCta.py",
   "ext": ".py",
   "bytes": 3471,
   "capa": "steps",
   "lineas": 79,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 23
    },
    {
     "nombre": "step_impl",
     "linea": 32
    },
    {
     "nombre": "step_impl",
     "linea": 39
    },
    {
     "nombre": "step_impl",
     "linea": 46
    },
    {
     "nombre": "step_impl",
     "linea": 53
    },
    {
     "nombre": "step_impl",
     "linea": 69
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta a cancelar \"{datos}\"",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton de Cancelar Cuenta",
     "linea": 23
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Si cancelar de la ventana modal",
     "linea": 32
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza la pantalla de confirmacion de cancelacion de cuenta",
     "linea": 39
    },
    {
     "tipo": "when",
     "texto": "Usuario de tap al boton confirmar",
     "linea": 46
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la costancia de cancelacion de cuenta",
     "linea": 53
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de cancelacion de cuenta \"{datos}\"",
     "linea": 69
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appCancelacion.feature",
    "MOBILE/src/test/features/appCancelacionNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoCancelacionCtaNoHappy.py",
   "ext": ".py",
   "bytes": 1683,
   "capa": "steps",
   "lineas": 39,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 13
    },
    {
     "nombre": "step_impl",
     "linea": 30
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "then",
     "texto": "Usuario valida que no puede cancelar una cuenta Ahorro Facil",
     "linea": 13
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no puede cancelar una cuenta con saldo disponible",
     "linea": 30
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appCancelacionNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoConsultaSaldosMovimientos.py",
   "ext": ".py",
   "bytes": 13653,
   "capa": "steps",
   "lineas": 339,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 14
    },
    {
     "nombre": "step_impl",
     "linea": 41
    },
    {
     "nombre": "step_impl",
     "linea": 55
    },
    {
     "nombre": "step_impl",
     "linea": 79
    },
    {
     "nombre": "step_impl",
     "linea": 90
    },
    {
     "nombre": "step_impl",
     "linea": 104
    },
    {
     "nombre": "step_impl",
     "linea": 111
    },
    {
     "nombre": "step_impl",
     "linea": 119
    },
    {
     "nombre": "step_impl",
     "linea": 136
    },
    {
     "nombre": "step_impl",
     "linea": 142
    },
    {
     "nombre": "step_impl",
     "linea": 150
    },
    {
     "nombre": "step_impl",
     "linea": 159
    },
    {
     "nombre": "step_impl",
     "linea": 165
    },
    {
     "nombre": "step_impl",
     "linea": 174
    },
    {
     "nombre": "step_impl",
     "linea": 195
    },
    {
     "nombre": "step_impl",
     "linea": 202
    },
    {
     "nombre": "step_impl",
     "linea": 216
    },
    {
     "nombre": "step_impl",
     "linea": 222
    },
    {
     "nombre": "step_impl",
     "linea": 236
    },
    {
     "nombre": "step_impl",
     "linea": 245
    },
    {
     "nombre": "step_impl",
     "linea": 253
    },
    {
     "nombre": "step_impl",
     "linea": 259
    },
    {
     "nombre": "step_impl",
     "linea": 265
    },
    {
     "nombre": "step_impl",
     "linea": 271
    },
    {
     "nombre": "step_impl",
     "linea": 277
    },
    {
     "nombre": "step_impl",
     "linea": 283
    },
    {
     "nombre": "step_impl",
     "linea": 289
    },
    {
     "nombre": "step_impl",
     "linea": 295
    },
    {
     "nombre": "step_impl",
     "linea": 305
    },
    {
     "nombre": "step_impl",
     "linea": 312
    },
    {
     "nombre": "step_impl",
     "linea": 321
    },
    {
     "nombre": "step_impl",
     "linea": 327
    },
    {
     "nombre": "step_impl",
     "linea": 336
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appMovimiento.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app \"{datos}\"",
     "linea": 14
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el listado de sus cuentas en el HomePage",
     "linea": 41
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa sesion a la app tutorial \"{datos}\"",
     "linea": 55
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el tutorial de bienvenida",
     "linea": 79
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de confirmacion de correo",
     "linea": 90
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta \"{datos}\"",
     "linea": 104
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre de su cuenta \"{datos}\"",
     "linea": 111
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nuevo nombre actualizado de su cuenta",
     "linea": 119
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona un movimiento \"{datos}\"",
     "linea": 136
    },
    {
     "tipo": "when",
     "texto": "Usuario modifica el nombre del movimiento \"{datos}\"",
     "linea": 142
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el nuevo nombre del movimiento actualizado",
     "linea": 150
    },
    {
     "tipo": "when",
     "texto": "Usuario borra el alías del movimiento",
     "linea": 159
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nombre original del movimiento",
     "linea": 165
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nuevo nombre del movimiento actualizado",
     "linea": 174
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta",
     "linea": 195
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir su numero de cuenta",
     "linea": 202
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle del movimiento",
     "linea": 216
    },
    {
     "tipo": "then",
     "texto": "Usuario podra compartir el detalle del movimiento",
     "linea": 222
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona una cuenta por su nombre \"{datos}\"",
     "linea": 236
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara su cuenta en el HomePage",
     "linea": 245
    },
    {
     "tipo": "then",
     "texto": "Usuario omitira el tutorial de bienvenida",
     "linea": 253
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el pop up de agregar correo",
     "linea": 259
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap en Lo haré después",
     "linea": 265
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el banner de desembolso",
     "linea": 271
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje sin movimientos",
     "linea": 277
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje sin movimientos en cuenta CTS",
     "linea": 283
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el mensaje para cliente sin cuentas",
     "linea": 289
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta DPF",
     "linea": 295
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el detalle de la cuenta CTS",
     "linea": 305
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el nuevo nombre actualizado de su cuenta",
     "linea": 312
    },
    {
     "tipo": "when",
     "texto": "Usuario borra el alías de la cuenta",
     "linea": 321
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el nombre original de la cuenta",
     "linea": 327
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap en Quiero agregar correo",
     "linea": 336
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appConsultaSaldosMovimientos.feature",
    "MOBILE/src/test/features/appNotificaciones.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoDesembolsoEAT.py",
   "ext": ".py",
   "bytes": 7593,
   "capa": "steps",
   "lineas": 165,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 23
    },
    {
     "nombre": "step_impl",
     "linea": 30
    },
    {
     "nombre": "step_impl",
     "linea": 37
    },
    {
     "nombre": "step_impl",
     "linea": 45
    },
    {
     "nombre": "step_impl",
     "linea": 52
    },
    {
     "nombre": "step_impl",
     "linea": 59
    },
    {
     "nombre": "step_impl",
     "linea": 65
    },
    {
     "nombre": "step_impl",
     "linea": 74
    },
    {
     "nombre": "step_impl",
     "linea": 84
    },
    {
     "nombre": "step_impl",
     "linea": 95
    },
    {
     "nombre": "step_impl",
     "linea": 108
    },
    {
     "nombre": "step_impl",
     "linea": 116
    },
    {
     "nombre": "step_impl",
     "linea": 137
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario valida el banner de Desembolso",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al banner de Desembolso",
     "linea": 23
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a desembolsar \"{datos}\"",
     "linea": 30
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el dia que desea pagar \"{datos}\"",
     "linea": 37
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el motivo del prestamo \"{datos}\"",
     "linea": 45
    },
    {
     "tipo": "when",
     "texto": "Usuario indica el numero de cuotas \"{datos}\"",
     "linea": 52
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap boton LO QUIERO",
     "linea": 59
    },
    {
     "tipo": "when",
     "texto": "Usuario elige si desea seguro o no \"{datos}\"",
     "linea": 65
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona cuenta a desembolsar \"{datos}\"",
     "linea": 74
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente y valida informacion del desembolso",
     "linea": 84
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC DesembolsoEAT",
     "linea": 95
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar DesembolsoEAT",
     "linea": 108
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia del desembolso",
     "linea": 116
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo \"{datos}\"",
     "linea": 137
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appDesembolsoEAT.feature",
    "MOBILE/src/test/features/appDesembolsoEATNoHappy.feature",
    "MOBILE/src/test/features/appDesembolsoURPI.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoDesembolsoURPI.py",
   "ext": ".py",
   "bytes": 4866,
   "capa": "steps",
   "lineas": 103,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 18
    },
    {
     "nombre": "step_impl",
     "linea": 24
    },
    {
     "nombre": "step_impl",
     "linea": 31
    },
    {
     "nombre": "step_impl",
     "linea": 38
    },
    {
     "nombre": "step_impl",
     "linea": 54
    },
    {
     "nombre": "step_impl",
     "linea": 76
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario valida el banner de Desembolso Urpi",
     "linea": 18
    },
    {
     "tipo": "when",
     "texto": "Usuario elige si desea seguro o no Urpi \"{datos}\"",
     "linea": 24
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente Urpi",
     "linea": 31
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC DesembolsoUrpi",
     "linea": 38
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia del desembolso Urpi",
     "linea": 54
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo desembolso Urpi \"{datos}\"",
     "linea": 76
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appDesembolsoURPI.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoLogiNoHappy.py",
   "ext": ".py",
   "bytes": 13190,
   "capa": "steps",
   "lineas": 314,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 14
    },
    {
     "nombre": "step_impl",
     "linea": 26
    },
    {
     "nombre": "step_impl",
     "linea": 38
    },
    {
     "nombre": "step_impl",
     "linea": 50
    },
    {
     "nombre": "step_impl",
     "linea": 72
    },
    {
     "nombre": "step_impl",
     "linea": 85
    },
    {
     "nombre": "step_impl",
     "linea": 92
    },
    {
     "nombre": "step_impl",
     "linea": 100
    },
    {
     "nombre": "step_impl",
     "linea": 108
    },
    {
     "nombre": "step_impl",
     "linea": 115
    },
    {
     "nombre": "step_impl",
     "linea": 123
    },
    {
     "nombre": "step_impl",
     "linea": 131
    },
    {
     "nombre": "step_impl",
     "linea": 170
    },
    {
     "nombre": "step_impl",
     "linea": 176
    },
    {
     "nombre": "step_impl",
     "linea": 182
    },
    {
     "nombre": "step_impl",
     "linea": 188
    },
    {
     "nombre": "step_impl",
     "linea": 205
    },
    {
     "nombre": "step_impl",
     "linea": 214
    },
    {
     "nombre": "step_impl",
     "linea": 220
    },
    {
     "nombre": "step_impl",
     "linea": 228
    },
    {
     "nombre": "step_impl",
     "linea": 236
    },
    {
     "nombre": "step_impl",
     "linea": 261
    },
    {
     "nombre": "step_impl",
     "linea": 267
    },
    {
     "nombre": "step_impl",
     "linea": 284
    },
    {
     "nombre": "step_impl",
     "linea": 291
    },
    {
     "nombre": "step_impl",
     "linea": 298
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Uy información ingresada es incorrecta\"",
     "linea": 14
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Información ingresada es incorrecta\"",
     "linea": 26
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"Superaste los intentos maximos para ingresar\"",
     "linea": 38
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin \"{datos}\"",
     "linea": 50
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de derivacion a agencia",
     "linea": 72
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del primer login",
     "linea": 85
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"La clave de internet debe ser mayor a 8 dígitos de largo\"",
     "linea": 92
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"Debe ingresar su clave de internet\"",
     "linea": 100
    },
    {
     "tipo": "when",
     "texto": "da click en input clave de internet",
     "linea": 108
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"Debe ingresar su documento\"",
     "linea": 115
    },
    {
     "tipo": "then",
     "texto": "Se valida el mensaje de error \"El documento debe tener entre 8 y 15 caracteres\"",
     "linea": 123
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP \"{datos}\"",
     "linea": 131
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en icono contactanos",
     "linea": 170
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"reportarlo\"",
     "linea": 176
    },
    {
     "tipo": "then",
     "texto": "Se redirecciona la llamada al número \"01 3199999\"",
     "linea": 182
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login \"{datos}\"",
     "linea": 188
    },
    {
     "tipo": "then",
     "texto": "Se verifica el modal \"¿No eres tu?\"",
     "linea": 205
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Mi Token\"",
     "linea": 214
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de activacion de token ingresando al APP",
     "linea": 220
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de activar token en agencia",
     "linea": 228
    },
    {
     "tipo": "given",
     "texto": "visualiza la pantalla del segundo login con token activo \"{datos}\"",
     "linea": 236
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en la opción \"Transferir a celular\"",
     "linea": 261
    },
    {
     "tipo": "when",
     "texto": "Usuario se bloquea por 3 intentos fallidos de clave internet \"{datos}\"",
     "linea": 267
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password incorrecta \"{datos}\"",
     "linea": 284
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password menor \"{datos}\"",
     "linea": 291
    },
    {
     "tipo": "given",
     "texto": "Usuario se ha bloqueado por 3 intentos fallidos de clave internet - Segundo Login \"{datos}\"",
     "linea": 298
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appLogin.feature",
    "MOBILE/src/test/features/appLoginNoHappy.feature",
    "MOBILE/src/test/features/appOlvideMiClave.feature",
    "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
    "MOBILE/src/test/features/appRegistro.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoLogin.py",
   "ext": ".py",
   "bytes": 4574,
   "capa": "steps",
   "lineas": 117,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 10
    },
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 23
    },
    {
     "nombre": "step_impl",
     "linea": 29
    },
    {
     "nombre": "step_impl",
     "linea": 47
    },
    {
     "nombre": "step_impl",
     "linea": 63
    },
    {
     "nombre": "step_impl",
     "linea": 71
    },
    {
     "nombre": "step_impl",
     "linea": 79
    },
    {
     "nombre": "step_impl",
     "linea": 95
    },
    {
     "nombre": "step_impl",
     "linea": 103
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento \"{datos}\"",
     "linea": 10
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa password \"{datos}\"",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "da click en ingresar",
     "linea": 23
    },
    {
     "tipo": "when",
     "texto": "valida identidad por correo electronico \"{datos}\"",
     "linea": 29
    },
    {
     "tipo": "then",
     "texto": "Se verifica el login al APP MiBanco correcto \"{datos}\"",
     "linea": 47
    },
    {
     "tipo": "then",
     "texto": "Se verifica la pantalla de visualizacion de token digital",
     "linea": 63
    },
    {
     "tipo": "then",
     "texto": "Se verifica redirección al paso 1 - interoperabilidad",
     "linea": 71
    },
    {
     "tipo": "when",
     "texto": "Usuario se desenrola",
     "linea": 79
    },
    {
     "tipo": "then",
     "texto": "Se valida la limpieza de datos en la pantalla de Login",
     "linea": 95
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco 2 \"{datos}\"",
     "linea": 103
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appLogin.feature",
    "MOBILE/src/test/features/appLoginNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoMiPerfil.py",
   "ext": ".py",
   "bytes": 3518,
   "capa": "steps",
   "lineas": 89,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 9
    },
    {
     "nombre": "step_impl",
     "linea": 15
    },
    {
     "nombre": "step_impl",
     "linea": 21
    },
    {
     "nombre": "step_impl",
     "linea": 27
    },
    {
     "nombre": "step_impl",
     "linea": 47
    },
    {
     "nombre": "step_impl",
     "linea": 62
    },
    {
     "nombre": "step_impl",
     "linea": 68
    },
    {
     "nombre": "step_impl",
     "linea": 74
    },
    {
     "nombre": "step_impl",
     "linea": 80
    },
    {
     "nombre": "step_impl",
     "linea": 86
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario selecciona Opciones",
     "linea": 9
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap MiPerfil",
     "linea": 15
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la pantalla MiPerfil",
     "linea": 21
    },
    {
     "tipo": "then",
     "texto": "Usuario da tap a Cerrar Sesion \"{datos}\"",
     "linea": 27
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara componente LPDP",
     "linea": 47
    },
    {
     "tipo": "then",
     "texto": "Usuario valida correo ofuscado",
     "linea": 62
    },
    {
     "tipo": "then",
     "texto": "Usuario valida numero telefonico ofuscado",
     "linea": 68
    },
    {
     "tipo": "then",
     "texto": "Usuario valida mensaje Ingresa tu correo electronico",
     "linea": 74
    },
    {
     "tipo": "then",
     "texto": "Usuario valida numero Agrega tu numero de celular en agencia",
     "linea": 80
    },
    {
     "tipo": "then",
     "texto": "Usuario NO visualizara componente LPDP",
     "linea": 86
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appMiPerfil.feature",
    "MOBILE/src/test/features/appNotificaciones.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoModoConfirmacion.py",
   "ext": ".py",
   "bytes": 3931,
   "capa": "steps",
   "lineas": 96,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 15
    },
    {
     "nombre": "step_impl",
     "linea": 24
    },
    {
     "nombre": "step_impl",
     "linea": 31
    },
    {
     "nombre": "step_impl",
     "linea": 40
    },
    {
     "nombre": "step_impl",
     "linea": 54
    },
    {
     "nombre": "step_impl",
     "linea": 60
    },
    {
     "nombre": "step_impl",
     "linea": 71
    },
    {
     "nombre": "step_impl",
     "linea": 78
    },
    {
     "nombre": "step_impl",
     "linea": 84
    },
    {
     "nombre": "step_impl",
     "linea": 92
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a las Opciones",
     "linea": 15
    },
    {
     "tipo": "given",
     "texto": "Usuario da tap al boton modo de confirmacion",
     "linea": 24
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el modo de confirmacion por correo",
     "linea": 31
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por correo",
     "linea": 40
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la opción Activar",
     "linea": 54
    },
    {
     "tipo": "when",
     "texto": "Usuario activa su token digital",
     "linea": 60
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la activacion del modo confirmacion por token",
     "linea": 71
    },
    {
     "tipo": "when",
     "texto": "Usuario valida animación de validación con Token digital",
     "linea": 78
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el modo de confirmacion por token",
     "linea": 84
    },
    {
     "tipo": "when",
     "texto": "Usuario hace click en el modo de confirmacion por correo",
     "linea": 92
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appModoConfirmacion.feature",
    "MOBILE/src/test/features/appNotificaciones.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoNotificación.py",
   "ext": ".py",
   "bytes": 6265,
   "capa": "steps",
   "lineas": 139,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 17
    },
    {
     "nombre": "step_impl",
     "linea": 52
    },
    {
     "nombre": "step_impl",
     "linea": 59
    },
    {
     "nombre": "step_impl",
     "linea": 66
    },
    {
     "nombre": "step_impl",
     "linea": 72
    },
    {
     "nombre": "step_impl",
     "linea": 81
    },
    {
     "nombre": "step_impl",
     "linea": 87
    },
    {
     "nombre": "step_impl",
     "linea": 94
    },
    {
     "nombre": "step_impl",
     "linea": 103
    },
    {
     "nombre": "step_impl",
     "linea": 111
    },
    {
     "nombre": "step_impl",
     "linea": 117
    },
    {
     "nombre": "step_impl",
     "linea": 123
    },
    {
     "nombre": "step_impl",
     "linea": 133
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appNotificaciones.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco Notificaciones \"{datos}\"",
     "linea": 17
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton notificaciones",
     "linea": 52
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para desactivar notificaciones",
     "linea": 59
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma apagar mis notificaciones",
     "linea": 66
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo desactivado",
     "linea": 72
    },
    {
     "tipo": "when",
     "texto": "Usuario visualiza el boton envio por correo desactivado",
     "linea": 81
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para continuar recibiendo notificaciones",
     "linea": 87
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara el boton envio por correo activado",
     "linea": 94
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap para activar notificaciones",
     "linea": 103
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en continuar recibiendo notificaciones",
     "linea": 111
    },
    {
     "tipo": "then",
     "texto": "Se debe validar la redirección a la pantalla de consulta",
     "linea": 117
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara la pantalla para cliente no afiliado",
     "linea": 123
    },
    {
     "tipo": "then",
     "texto": "Usuario debe validar que no aparezca texto nuevo",
     "linea": 133
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appNotificaciones.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoOlvideClave.py",
   "ext": ".py",
   "bytes": 3825,
   "capa": "steps",
   "lineas": 90,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 11
    },
    {
     "nombre": "step_impl",
     "linea": 21
    },
    {
     "nombre": "step_impl",
     "linea": 29
    },
    {
     "nombre": "step_impl",
     "linea": 40
    },
    {
     "nombre": "step_impl",
     "linea": 48
    },
    {
     "nombre": "step_impl",
     "linea": 54
    },
    {
     "nombre": "step_impl",
     "linea": 60
    },
    {
     "nombre": "step_impl",
     "linea": 66
    },
    {
     "nombre": "step_impl",
     "linea": 75
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario da tap en el enlace Olvide mi clave de internet",
     "linea": 11
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero \"{datos}\"",
     "linea": 21
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave",
     "linea": 29
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Verificar \"{datos}\"",
     "linea": 40
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet \"{datos}\"",
     "linea": 48
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet \"{datos}\"",
     "linea": 54
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet \"{datos}\"",
     "linea": 60
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones has creado con exito tu clave cambio_clave \"{datos}\"",
     "linea": 66
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de cambio de clave \"{datos}\"",
     "linea": 75
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appOlvideMiClave.feature",
    "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoOlvideClaveNoHappy.py",
   "ext": ".py",
   "bytes": 942,
   "capa": "steps",
   "lineas": 19,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 14
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente cambio_clave fallido",
     "linea": 14
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoPagoPrestamos.py",
   "ext": ".py",
   "bytes": 4652,
   "capa": "steps",
   "lineas": 104,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 20
    },
    {
     "nombre": "step_impl",
     "linea": 28
    },
    {
     "nombre": "step_impl",
     "linea": 40
    },
    {
     "nombre": "step_impl",
     "linea": 46
    },
    {
     "nombre": "step_impl",
     "linea": 58
    },
    {
     "nombre": "step_impl",
     "linea": 64
    },
    {
     "nombre": "step_impl",
     "linea": 73
    },
    {
     "nombre": "step_impl",
     "linea": 79
    },
    {
     "nombre": "step_impl",
     "linea": 93
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBasePagos.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a opcion pagos",
     "linea": 20
    },
    {
     "tipo": "given",
     "texto": "Usuario selecionar pagar mis prestamos",
     "linea": 28
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la opcion de pago \"{datos}\"",
     "linea": 40
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar la cuenta para pagar \"{datos}\"",
     "linea": 46
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a boton siguiente PagoPrestamos",
     "linea": 58
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta Terminos y Condiciones PagoPrestamos",
     "linea": 64
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a pagar mi Prestamo",
     "linea": 73
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia del pago de prestamo",
     "linea": 79
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia en el correo PagoPrestamos \"{datos}\"",
     "linea": 93
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appPagoPrestamos.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoRegistro.py",
   "ext": ".py",
   "bytes": 6109,
   "capa": "steps",
   "lineas": 148,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 14
    },
    {
     "nombre": "step_impl",
     "linea": 24
    },
    {
     "nombre": "step_impl",
     "linea": 31
    },
    {
     "nombre": "step_impl",
     "linea": 41
    },
    {
     "nombre": "step_impl",
     "linea": 51
    },
    {
     "nombre": "step_impl",
     "linea": 66
    },
    {
     "nombre": "step_impl",
     "linea": 75
    },
    {
     "nombre": "step_impl",
     "linea": 81
    },
    {
     "nombre": "step_impl",
     "linea": 87
    },
    {
     "nombre": "step_impl",
     "linea": 94
    },
    {
     "nombre": "step_impl",
     "linea": 101
    },
    {
     "nombre": "step_impl",
     "linea": 114
    },
    {
     "nombre": "step_impl",
     "linea": 134
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario da tap al boton Registrate",
     "linea": 14
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap a registrarme con mi tarjeta de debito \"{datos}\"",
     "linea": 24
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa su documento, tarjeta y clave de cajero registro \"{datos}\"",
     "linea": 31
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente registro \"{datos}\"",
     "linea": 41
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo registro\"{datos}\"",
     "linea": 51
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Siguiente \"{datos}\"",
     "linea": 66
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la nueva clave de internet registro \"{datos}\"",
     "linea": 75
    },
    {
     "tipo": "when",
     "texto": "Usuario confirma la nueva clave de internet registro \"{datos}\"",
     "linea": 81
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta los terminos y condiciones y da click en el boton Aceptar \"{datos}\"",
     "linea": 87
    },
    {
     "tipo": "when",
     "texto": "Usuario da clik en el boton Crear mi nueva clave de internet registro\"{datos}\"",
     "linea": 94
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de Felicitaciones te registraste exitosamente \"{datos}\"",
     "linea": 101
    },
    {
     "tipo": "then",
     "texto": "Usuario ingresa a la app con la contraseña creada \"{datos}\"",
     "linea": 114
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el correo de confirmacion de registro del cliente en NCD \"{datos}\"",
     "linea": 134
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appRegistro.feature",
    "MOBILE/src/test/features/appRegistroNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoRegistroNoHappy.py",
   "ext": ".py",
   "bytes": 4800,
   "capa": "steps",
   "lineas": 102,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 17
    },
    {
     "nombre": "step_impl",
     "linea": 24
    },
    {
     "nombre": "step_impl",
     "linea": 30
    },
    {
     "nombre": "step_impl",
     "linea": 56
    },
    {
     "nombre": "step_impl",
     "linea": 96
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente - Registro fallido",
     "linea": 17
    },
    {
     "tipo": "then",
     "texto": "Usuario visualizara mensaje de error Informacion ingresada es incorrecta",
     "linea": 24
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por intentos fallidos de clave pin - Registro \"{datos}\"",
     "linea": 30
    },
    {
     "tipo": "given",
     "texto": "Usuario se bloquea por OTP - Registro \"{datos}\"",
     "linea": 56
    },
    {
     "tipo": "then",
     "texto": "Se validará el pop up Uy No tienes correo",
     "linea": 96
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
    "MOBILE/src/test/features/appRegistroNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrasCuentas.py",
   "ext": ".py",
   "bytes": 5416,
   "capa": "steps",
   "lineas": 110,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 25
    },
    {
     "nombre": "step_impl",
     "linea": 35
    },
    {
     "nombre": "step_impl",
     "linea": 41
    },
    {
     "nombre": "step_impl",
     "linea": 47
    },
    {
     "nombre": "step_impl",
     "linea": 53
    },
    {
     "nombre": "step_impl",
     "linea": 59
    },
    {
     "nombre": "step_impl",
     "linea": 68
    },
    {
     "nombre": "step_impl",
     "linea": 77
    },
    {
     "nombre": "step_impl",
     "linea": 98
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otras cuentas de Mibanco \"{datos}\"",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen transferencias_otras_cuentas \"{datos}\"",
     "linea": 25
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa la cuenta destino transferencias_otras_cuentas \"{datos}\"",
     "linea": 35
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona el tipo de moneda transferencias_otras_cuentas \"{datos}\"",
     "linea": 41
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir \"{datos}\"",
     "linea": 47
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transferencias_otras_cuentas \"{datos}\"",
     "linea": 53
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencia \"{datos}\"",
     "linea": 59
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar transferencias_otras_cuentas \"{datos}\"",
     "linea": 68
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_otras_cuentas \"{datos}\"",
     "linea": 77
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otras cuentas en el correo \"{datos}\"",
     "linea": 98
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasOtrasCuentas.feature",
    "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "ext": ".py",
   "bytes": 4409,
   "capa": "steps",
   "lineas": 98,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 15
    },
    {
     "nombre": "step_impl",
     "linea": 21
    },
    {
     "nombre": "step_impl",
     "linea": 35
    },
    {
     "nombre": "step_impl",
     "linea": 50
    },
    {
     "nombre": "step_impl",
     "linea": 59
    },
    {
     "nombre": "step_impl",
     "linea": 76
    },
    {
     "nombre": "step_impl",
     "linea": 91
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario ingresa menos del monto minimo a transferir \"{datos}\"",
     "linea": 15
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"el monto debe ser mayor o igual a\"",
     "linea": 21
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"el monto debe ser menor o igual a\"",
     "linea": 35
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa codigo otp erroneo y da tap en el boton validar",
     "linea": 50
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"codigo ingresado no es valido\"",
     "linea": 59
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"El monto a transferir excede el saldo disponible\"",
     "linea": 76
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje \"No se peude realizar transferencias.\"",
     "linea": 91
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrosBancosCCI.py",
   "ext": ".py",
   "bytes": 14351,
   "capa": "steps",
   "lineas": 262,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 26
    },
    {
     "nombre": "step_impl",
     "linea": 37
    },
    {
     "nombre": "step_impl",
     "linea": 43
    },
    {
     "nombre": "step_impl",
     "linea": 51
    },
    {
     "nombre": "step_impl",
     "linea": 59
    },
    {
     "nombre": "step_impl",
     "linea": 69
    },
    {
     "nombre": "step_impl",
     "linea": 93
    },
    {
     "nombre": "step_impl",
     "linea": 118
    },
    {
     "nombre": "step_impl",
     "linea": 135
    },
    {
     "nombre": "step_impl",
     "linea": 207
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos",
     "linea": 26
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de CCI destino \"{datos}\"",
     "linea": 37
    },
    {
     "tipo": "when",
     "texto": "Usuario seleccionar transferencia inmediata",
     "linea": 43
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cci \"{datos}\"",
     "linea": 51
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencias_cci \"{datos}\"",
     "linea": 59
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC de la transferencias_cci",
     "linea": 69
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cci \"{datos}\"",
     "linea": 93
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos cci en el correo \"{datos}\"",
     "linea": 118
    },
    {
     "tipo": "given",
     "texto": "Usuario realizo \"{cantidad}\" transferencias de \"{monto}\" \"{datos}\"",
     "linea": 135
    },
    {
     "tipo": "when",
     "texto": "Usuario realiza la 3era transferencia de \"{monto}\" \"{datos}\"",
     "linea": 207
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCCI.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "ext": ".py",
   "bytes": 1914,
   "capa": "steps",
   "lineas": 32,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 23
    },
    {
     "nombre": "step_impl",
     "linea": 29
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error validacion monto menor limite minimo",
     "linea": 23
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error validacion monto mayor limite maximo",
     "linea": 29
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrosBancosCel.py",
   "ext": ".py",
   "bytes": 12510,
   "capa": "steps",
   "lineas": 232,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 21
    },
    {
     "nombre": "step_impl",
     "linea": 32
    },
    {
     "nombre": "step_impl",
     "linea": 54
    },
    {
     "nombre": "step_impl",
     "linea": 83
    },
    {
     "nombre": "step_impl",
     "linea": 89
    },
    {
     "nombre": "step_impl",
     "linea": 104
    },
    {
     "nombre": "step_impl",
     "linea": 116
    },
    {
     "nombre": "step_impl",
     "linea": 131
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap en A otros bancos con Celular",
     "linea": 21
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el numero de contacto \"{datos}\"",
     "linea": 32
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transferencias_cel \"{datos}\"",
     "linea": 54
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencias_cel \"{datos}\"",
     "linea": 83
    },
    {
     "tipo": "when",
     "texto": "Usuario acepta TyC de la transferencias_cel",
     "linea": 89
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transferencias_cel \"{datos}\"",
     "linea": 104
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia a otros bancos con celular en el correo \"{datos}\"",
     "linea": 116
    },
    {
     "tipo": "when",
     "texto": "Usuario realiza \"{cantidad}\" transferencias de \"{monto}\" Cel \"{datos}\"",
     "linea": 131
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "ext": ".py",
   "bytes": 3933,
   "capa": "steps",
   "lineas": 69,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 21
    },
    {
     "nombre": "step_impl",
     "linea": 60
    }
   ],
   "imports": [
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "when",
     "texto": "Usuario intenta transferir excendiendo el monto máximo \"{monto}\" Cel \"{datos}\"",
     "linea": 21
    },
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"Alcanzaste el monto máximo diario de transferencias\"",
     "linea": 60
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCelNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfPropias.py",
   "ext": ".py",
   "bytes": 5198,
   "capa": "steps",
   "lineas": 100,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 25
    },
    {
     "nombre": "step_impl",
     "linea": 34
    },
    {
     "nombre": "step_impl",
     "linea": 42
    },
    {
     "nombre": "step_impl",
     "linea": 49
    },
    {
     "nombre": "step_impl",
     "linea": 55
    },
    {
     "nombre": "step_impl",
     "linea": 61
    },
    {
     "nombre": "step_impl",
     "linea": 68
    },
    {
     "nombre": "step_impl",
     "linea": 89
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario ingresa a la opcion de Transferencias y da tap a Entre mis cuentas Mibanco \"{datos}\"",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen entre_mis_cuentas \"{datos}\"",
     "linea": 25
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta destino entre_mis_cuentas \"{datos}\"",
     "linea": 34
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el monto a transferir transfPropias \"{datos}\"",
     "linea": 42
    },
    {
     "tipo": "when",
     "texto": "Usuario da tap en el boton Siguiente transfPropias \"{datos}\"",
     "linea": 49
    },
    {
     "tipo": "when",
     "texto": "Usuario verifica informacion de la transferencia Propia \"{datos}\"",
     "linea": 55
    },
    {
     "tipo": "when",
     "texto": "Usuario da click en el boton transferir \"{datos}\"",
     "linea": 61
    },
    {
     "tipo": "then",
     "texto": "Usuario valida la constancia de transferencia exitosa transfPropias \"{datos}\"",
     "linea": 68
    },
    {
     "tipo": "then",
     "texto": "Usuario valida constancia de transferencia entre mis cuentas en el correo \"{datos}\"",
     "linea": 89
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasCuentasPropias.feature",
    "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "fw": "MOBILE",
   "nombre": "steps_appMiBancoTransfPropiasNoHappy.py",
   "ext": ".py",
   "bytes": 2136,
   "capa": "steps",
   "lineas": 41,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 30
    }
   ],
   "imports": [
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "then",
     "texto": "Usuario valida el mensaje de error \"Debe ingresar un monto\"",
     "linea": 16
    },
    {
     "tipo": "then",
     "texto": "Usuario valida que no se haya podido realizar la transferencia",
     "linea": 30
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "fw": "MOBILE",
   "nombre": "steps_utilitarios.py",
   "ext": ".py",
   "bytes": 5236,
   "capa": "steps",
   "lineas": 115,
   "clases": [],
   "funciones": [
    {
     "nombre": "step_impl",
     "linea": 16
    },
    {
     "nombre": "step_impl",
     "linea": 31
    },
    {
     "nombre": "step_impl",
     "linea": 58
    },
    {
     "nombre": "step_impl",
     "linea": 67
    },
    {
     "nombre": "step_impl",
     "linea": 110
    }
   ],
   "imports": [
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ],
   "steps": [
    {
     "tipo": "given",
     "texto": "Usuario se encuentra en la APP MiBanco \"{datos}\"",
     "linea": 16
    },
    {
     "tipo": "when",
     "texto": "Usuario extrae el otp del correo \"{datos}\"",
     "linea": 31
    },
    {
     "tipo": "when",
     "texto": "Usuario ingresa el codigo otp y da click en el boton Validar \"{datos}\"",
     "linea": 58
    },
    {
     "tipo": "given",
     "texto": "Usuario se encuentra logueado en la APP MiBanco \"{datos}\"",
     "linea": 67
    },
    {
     "tipo": "when",
     "texto": "Usuario selecciona la cuenta origen \"{datos}\"",
     "linea": 110
    }
   ],
   "usado_por": [
    "MOBILE/src/test/features/appApertura.feature",
    "MOBILE/src/test/features/appAperturaNoHappy.feature",
    "MOBILE/src/test/features/appCancelacion.feature",
    "MOBILE/src/test/features/appCancelacionNoHappy.feature",
    "MOBILE/src/test/features/appConsultaSaldosMovimientos.feature",
    "MOBILE/src/test/features/appDesembolsoEAT.feature",
    "MOBILE/src/test/features/appDesembolsoEATNoHappy.feature",
    "MOBILE/src/test/features/appDesembolsoURPI.feature",
    "MOBILE/src/test/features/appLogin.feature",
    "MOBILE/src/test/features/appLoginNoHappy.feature",
    "MOBILE/src/test/features/appMiPerfil.feature",
    "MOBILE/src/test/features/appModoConfirmacion.feature",
    "MOBILE/src/test/features/appNotificaciones.feature",
    "MOBILE/src/test/features/appOlvideMiClave.feature",
    "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
    "MOBILE/src/test/features/appPagoPrestamos.feature",
    "MOBILE/src/test/features/appRegistro.feature",
    "MOBILE/src/test/features/appTransferenciasCuentasPropias.feature",
    "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrasCuentas.feature",
    "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCCI.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature",
    "MOBILE/src/test/features/appTransferenciasOtrosBancosCelNoHappy.feature"
   ]
  },
  {
   "id": "MOBILE/src/test/library/config_mobile.py",
   "fw": "MOBILE",
   "nombre": "config_mobile.py",
   "ext": ".py",
   "bytes": 8675,
   "capa": "library",
   "lineas": 247,
   "clases": [
    {
     "nombre": "AppConfig",
     "linea": 2,
     "metodos": []
    }
   ],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/convertir a pdf.py",
   "fw": "MOBILE",
   "nombre": "convertir a pdf.py",
   "ext": ".py",
   "bytes": 2234,
   "capa": "library",
   "lineas": 59,
   "clases": [],
   "funciones": [
    {
     "nombre": "convertir_word_a_pdf",
     "linea": 11
    }
   ],
   "imports": [],
   "steps": []
  },
  {
   "id": "MOBILE/src/test/library/db_connection.py",
   "fw": "MOBILE",
   "nombre": "db_connection.py",
   "ext": ".py",
   "bytes": 2125,
   "capa": "library",
   "lineas": 50,
   "clases": [],
   "funciones": [
    {
     "nombre": "connectionBD",
     "linea": 6
    },
    {
     "nombre": "consultaCliente",
     "linea": 32
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/encryptar.py",
   "fw": "MOBILE",
   "nombre": "encryptar.py",
   "ext": ".py",
   "bytes": 995,
   "capa": "library",
   "lineas": 30,
   "clases": [],
   "funciones": [
    {
     "nombre": "hash_password",
     "linea": 4
    },
    {
     "nombre": "check_password",
     "linea": 11
    }
   ],
   "imports": [],
   "steps": []
  },
  {
   "id": "MOBILE/src/test/library/excel_reader.py",
   "fw": "MOBILE",
   "nombre": "excel_reader.py",
   "ext": ".py",
   "bytes": 966,
   "capa": "library",
   "lineas": 32,
   "clases": [],
   "funciones": [
    {
     "nombre": "data",
     "linea": 4
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBasePagos.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appMovimiento.py",
    "MOBILE/src/test/pages/pages_appNotificaciones.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/report_html.py",
   "fw": "MOBILE",
   "nombre": "report_html.py",
   "ext": ".py",
   "bytes": 731,
   "capa": "library",
   "lineas": 15,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": []
  },
  {
   "id": "MOBILE/src/test/library/storage_connection.py",
   "fw": "MOBILE",
   "nombre": "storage_connection.py",
   "ext": ".py",
   "bytes": 2860,
   "capa": "library",
   "lineas": 76,
   "clases": [],
   "funciones": [
    {
     "nombre": "get_table_client",
     "linea": 22
    },
    {
     "nombre": "save_to_table",
     "linea": 44
    }
   ],
   "imports": [
    "MOBILE/src/test/library/variables.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/util_mobile.py",
   "fw": "MOBILE",
   "nombre": "util_mobile.py",
   "ext": ".py",
   "bytes": 5227,
   "capa": "library",
   "lineas": 131,
   "clases": [],
   "funciones": [
    {
     "nombre": "get_tag_value",
     "linea": 13
    },
    {
     "nombre": "scrollMobile",
     "linea": 17
    },
    {
     "nombre": "long_press_action",
     "linea": 25
    },
    {
     "nombre": "scroll_until_element_visible",
     "linea": 31
    },
    {
     "nombre": "scroll_until_element_not_visible",
     "linea": 45
    },
    {
     "nombre": "scroll_until_element_enabled",
     "linea": 61
    },
    {
     "nombre": "validar_formato_dato",
     "linea": 77
    },
    {
     "nombre": "capture_image",
     "linea": 96
    },
    {
     "nombre": "get_element_height",
     "linea": 101
    },
    {
     "nombre": "get_viewport_height",
     "linea": 106
    },
    {
     "nombre": "scroll_and_capture_v2",
     "linea": 112
    }
   ],
   "imports": [
    "MOBILE/src/test/library/variables.py",
    "MOBILE/src/test/library/word_generate.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_utilitarios.py",
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appMovimiento.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/utils.py",
   "fw": "MOBILE",
   "nombre": "utils.py",
   "ext": ".py",
   "bytes": 11440,
   "capa": "library",
   "lineas": 267,
   "clases": [],
   "funciones": [
    {
     "nombre": "generate_html_for_all_features",
     "linea": 9
    },
    {
     "nombre": "generate_html_for_each_feature",
     "linea": 38
    },
    {
     "nombre": "process_data_json",
     "linea": 62
    },
    {
     "nombre": "count_total_scenarios_and_steps",
     "linea": 141
    },
    {
     "nombre": "create_report_folder",
     "linea": 161
    },
    {
     "nombre": "sum_durations_and_average_duration",
     "linea": 185
    },
    {
     "nombre": "delete_screenshots_folder",
     "linea": 203
    },
    {
     "nombre": "modify_json_with_img",
     "linea": 208
    },
    {
     "nombre": "modify_json_behave",
     "linea": 221
    },
    {
     "nombre": "json_to_junit",
     "linea": 233
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/variables.py",
   "fw": "MOBILE",
   "nombre": "variables.py",
   "ext": ".py",
   "bytes": 1187,
   "capa": "library",
   "lineas": 22,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py",
    "MOBILE/src/test/library/storage_connection.py",
    "MOBILE/src/test/library/util_mobile.py"
   ]
  },
  {
   "id": "MOBILE/src/test/library/word_generate.py",
   "fw": "MOBILE",
   "nombre": "word_generate.py",
   "ext": ".py",
   "bytes": 13043,
   "capa": "library",
   "lineas": 357,
   "clases": [],
   "funciones": [
    {
     "nombre": "renderizar_plantilla",
     "linea": 30
    },
    {
     "nombre": "tabla_estado",
     "linea": 63
    },
    {
     "nombre": "generate_word_from_table",
     "linea": 70
    },
    {
     "nombre": "start_up_word",
     "linea": 113
    },
    {
     "nombre": "crear_tabla_inicio",
     "linea": 148
    },
    {
     "nombre": "copy_existent_word",
     "linea": 207
    },
    {
     "nombre": "add_image_to_word",
     "linea": 216
    },
    {
     "nombre": "add_image_to_word_web",
     "linea": 243
    },
    {
     "nombre": "send_text",
     "linea": 270
    },
    {
     "nombre": "borrar_word",
     "linea": 285
    },
    {
     "nombre": "end_to_word",
     "linea": 292
    },
    {
     "nombre": "generar_secuencia",
     "linea": 315
    },
    {
     "nombre": "set_cell_text",
     "linea": 321
    },
    {
     "nombre": "colorRGB",
     "linea": 334
    },
    {
     "nombre": "colorStatus",
     "linea": 340
    },
    {
     "nombre": "generar_fecha",
     "linea": 347
    },
    {
     "nombre": "generar_hora",
     "linea": 353
    }
   ],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/environment.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBasePagos.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appMovimiento.py",
    "MOBILE/src/test/pages/pages_appNotificaciones.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "fw": "MOBILE",
   "nombre": "pages_appAperturaCta.py",
   "ext": ".py",
   "bytes": 24813,
   "capa": "pages",
   "lineas": 433,
   "clases": [
    {
     "nombre": "APP_APERTURA_CUENTA",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "click_abre_tu_cuenta_ahorros",
      "seleccionar_tipo_cuenta",
      "validacion_parati",
      "seleccionar_tipo_moneda",
      "click_abrirCuenta",
      "validacionEsteCanal",
      "validacion_superaste_maximo_intentos",
      "validacion_acercate_agencia_cercana",
      "click_modalEntiendo",
      "click_check_aceptaTerminosyCondiciones",
      "click_check_residenciaFiscal",
      "click_abrirCuenta_verificada",
      "esperarPantallaOtp",
      "ingresa_otp_aperturaCta",
      "click_Validar",
      "verificar_creacion_cuenta",
      "boton_terminar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appBasePage.py",
   "fw": "MOBILE",
   "nombre": "pages_appBasePage.py",
   "ext": ".py",
   "bytes": 51508,
   "capa": "pages",
   "lineas": 862,
   "clases": [
    {
     "nombre": "BASE_PAGE",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "click_omitir_tutorial",
      "click_Si__ese_es_mi_correo",
      "validacion_Login",
      "click_Opciones",
      "click_MiPerfil",
      "click_ModoConfirmacion",
      "click_cerrar_sesion",
      "click_transferencias",
      "click_pagos",
      "seleccionar_Cuenta",
      "seleccionar_cuenta_por_nombre",
      "seleccionar_cuenta_por_nombre_saldo",
      "cerrarBannerDesembolso",
      "validar_BannerDesembolso",
      "validar_BannerDesembolsoEAT",
      "click_banner_desembolsoEAT",
      "validar_BannerDesembolsoURPI",
      "validar_listado_cuentas",
      "seleccionar_cuenta_por_alias",
      "tutorial_paso1",
      "tutorial_paso2",
      "tutorial_paso3",
      "tutorial_paso4",
      "tutorial_paso5",
      "validacion_confirmacion_correo",
      "validacion_agregar_correo",
      "click_lo_hare_despues",
      "click_quiero_agregar_correo",
      "validacion_gracias_por_confirmar",
      "click_hazlo_aqui",
      "mensaje_sin_cuentas",
      "validacion_pantalla_consultas"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appBasePagos.py",
   "fw": "MOBILE",
   "nombre": "pages_appBasePagos.py",
   "ext": ".py",
   "bytes": 2266,
   "capa": "pages",
   "lineas": 53,
   "clases": [
    {
     "nombre": "BASE_PAGOS",
     "linea": 15,
     "metodos": [
      "__init__",
      "get_data",
      "click_pagar_mis_prestamos"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "fw": "MOBILE",
   "nombre": "pages_appBaseTransferencias.py",
   "ext": ".py",
   "bytes": 8249,
   "capa": "pages",
   "lineas": 146,
   "clases": [
    {
     "nombre": "BASE_TRANSFERENCIAS",
     "linea": 15,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "validacion_page_transferencias",
      "click_transferenciasOtrasCuentasMiBanco",
      "click_transferenciasEntreMisCuentasMiBanco",
      "click_transferenciasOtrosBancosCelular",
      "click_transferenciasOtrosBancosCCI"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "fw": "MOBILE",
   "nombre": "pages_appCancelarCta.py",
   "ext": ".py",
   "bytes": 3879,
   "capa": "pages",
   "lineas": 73,
   "clases": [
    {
     "nombre": "APP_CANCELACION_CUENTA",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validarConfirmacionCancelacion",
      "click_confirmar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "fw": "MOBILE",
   "nombre": "pages_appCancelarCta2.py",
   "ext": ".py",
   "bytes": 4836,
   "capa": "pages",
   "lineas": 84,
   "clases": [
    {
     "nombre": "APP_CANCELACION_CUENTA2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validarConstanciaCancelacionCuenta",
      "click_btn_ir_inicio"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appCuenta.py",
   "fw": "MOBILE",
   "nombre": "pages_appCuenta.py",
   "ext": ".py",
   "bytes": 43198,
   "capa": "pages",
   "lineas": 698,
   "clases": [
    {
     "nombre": "APP_CUENTA",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "obtener_nombre_cuenta",
      "click_mas_opciones",
      "click_cancelar_cuenta",
      "validarModalEstasSeguro",
      "click_si_cancelar",
      "click_editar_nombre",
      "input_alias_cuenta",
      "boton_guardar",
      "validacion_nuevo_alias",
      "boton_back",
      "borrar_alias",
      "seleccionar_movimiento",
      "seleccionar_movimiento_alias",
      "validacion_detalle_cuenta",
      "boton_compartir_cuenta",
      "validacion_cuenta_ahorro_facil",
      "validacion_no_exista_mas_opciones",
      "validacion_modal_cuenta_no_puede_ser_cancelada",
      "boton_entiendo",
      "mensaje_sin_movimientos",
      "validacion_detalle_cuenta_DPF",
      "tap_mas_informacion",
      "tap_menos_informacion",
      "validar_mas_informacion",
      "validacion_detalle_cuenta_CTS",
      "validacion_mis_movimientos"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoEAT.py",
   "ext": ".py",
   "bytes": 16255,
   "capa": "pages",
   "lineas": 294,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOEAT",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacionPageDesembolsoEAT",
      "ingresar_monto_a_desembolsar",
      "click_que_dia_pagar",
      "seleccionar_dia_pagar",
      "click_motivo_prestamo",
      "seleccionar_motivo_prestamo",
      "validacionCuotas",
      "seleccionar_cuotas",
      "click_lo_quiero",
      "modal_por_ahora_no",
      "seleccionar_seguro_si_o_no",
      "validacion_Cuotas",
      "btn_continuar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoEAT2.py",
   "ext": ".py",
   "bytes": 6840,
   "capa": "pages",
   "lineas": 131,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOEAT2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "boton_más_informacion",
      "boton_menos_informacion",
      "click_seleccionarCuenta_a_Desembolsar",
      "seleccionarCuentaDesembolsar",
      "click_boton_siguiente"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoEAT3.py",
   "ext": ".py",
   "bytes": 13493,
   "capa": "pages",
   "lineas": 251,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOEAT3",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacionPage3",
      "verifica_informacion_desembolso",
      "btn_acepto_TYC",
      "acepto_tyc",
      "btn_acepto_TYC_seguro",
      "acepto_tyc_seguro",
      "boton_desembolsar",
      "esperarPantallaOTP_EAT",
      "validacion_constancia",
      "guardar_numero_operacion",
      "boton_ver_mis_prestamos",
      "validacion_redireccionamiento_ver_prestamos"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoURPI.py",
   "ext": ".py",
   "bytes": 3542,
   "capa": "pages",
   "lineas": 77,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOURPI",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_urpi_paso1",
      "seleccionSeguroURPI"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoURPI2.py",
   "ext": ".py",
   "bytes": 8086,
   "capa": "pages",
   "lineas": 158,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOURPI2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_page2_urpi",
      "btn_acepto_TYC",
      "acepto_tyc",
      "btn_acepto_TYC_seguro",
      "acepto_tyc_seguro",
      "boton_desembolsar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "fw": "MOBILE",
   "nombre": "pages_appDesembolsoURPI3.py",
   "ext": ".py",
   "bytes": 6677,
   "capa": "pages",
   "lineas": 135,
   "clases": [
    {
     "nombre": "APP_DESEMBOLSOURPI3",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_page3_urpi",
      "boton_más_informacion",
      "verifica_informacion_desembolso",
      "guardar_numero_operacion",
      "ver_mis_prestamos"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appLogin.py",
   "fw": "MOBILE",
   "nombre": "pages_appLogin.py",
   "ext": ".py",
   "bytes": 55240,
   "capa": "pages",
   "lineas": 908,
   "clases": [
    {
     "nombre": "APP_LOGIN",
     "linea": 19,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "abrir_appMiBanco",
      "click_ingresar",
      "validacion_login_primera_vez",
      "ingresar_nro_doc",
      "ingresar_password",
      "click_clave_internet",
      "click_ojo",
      "click_ingresar2",
      "click_valida_identidad_correo",
      "esperar_casillas_otp_login",
      "ingresa_otp_login",
      "click_siguiente",
      "click_olvide_mi_clave",
      "click_registrate_aqui",
      "mensaje_error_uy_informacion_incorrecta",
      "mensaje_error_informacion_ingresada_incorrecta",
      "mensaje_error_superaste_maximo_intentos",
      "click_btn_entiendo",
      "validacion_pantalla_login",
      "validacion_pantalla_dervicacion_agencia",
      "validacion_msj_error_clave_menor_digitos",
      "validacion_msj_error_clave_vacia",
      "validacion_msj_error_documento_vacio",
      "validacion_msj_error_documento_menor_digitos",
      "click_icono_contactanos",
      "captura_llamada",
      "validacion_login_segunda_vez",
      "click_opcion_reportalo",
      "verificar_modal_no_eres_tu",
      "click_btn_llamar",
      "click_mi_token",
      "verificar_pantalla_inf_activacion_token_app",
      "verificar_pantalla_blck_activacion_token_agencia",
      "click_transferiri_a_celular",
      "validar_primera_pantalla_bienvenida",
      "click_btn_continuar",
      "validar_segunda_pantalla_bienvenida"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "fw": "MOBILE",
   "nombre": "pages_appMiPerfil.py",
   "ext": ".py",
   "bytes": 22096,
   "capa": "pages",
   "lineas": 389,
   "clases": [
    {
     "nombre": "APP_MIPERFIL",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_page_miperfil",
      "click_quitar",
      "click_quitar2",
      "validar_autorizaste_recibir_informacion",
      "tap_autorizaste_recibir_informacion",
      "validar_modal_LPDP",
      "tap_conocer_mas",
      "scroll_LPDP",
      "cerrar_LPDP",
      "tap_dejar_recibir_informacion",
      "validar_correo_ofuscado",
      "validar_telefono_ofuscado",
      "mensaje_sin_correo",
      "mensaje_sin_telefono"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "fw": "MOBILE",
   "nombre": "pages_appModoDeConfirmacion.py",
   "ext": ".py",
   "bytes": 11210,
   "capa": "pages",
   "lineas": 191,
   "clases": [
    {
     "nombre": "APP_MODO_CONFIRMACION",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "validacion_pageModoConfirmacion",
      "tap_opcion_correo",
      "esperarPantallaOtp",
      "tap_validar_otp",
      "validacion_Modo_Confirmacion_Correo",
      "click_activar_token",
      "validacion_Modo_Confirmacion_Token",
      "tap_opcion_token"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "fw": "MOBILE",
   "nombre": "pages_appMovimiento.py",
   "ext": ".py",
   "bytes": 12095,
   "capa": "pages",
   "lineas": 204,
   "clases": [
    {
     "nombre": "APP_MOVIMIENTO",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "modificar_nombre_mov",
      "boton_guardar",
      "validacion_nuevo_alias",
      "borrar_alias_mov",
      "validacion_detalle_movimiento",
      "boton_compartir",
      "validacion_detalle_movimiento_compartir"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appNotificaciones.py",
   "fw": "MOBILE",
   "nombre": "pages_appNotificaciones.py",
   "ext": ".py",
   "bytes": 15297,
   "capa": "pages",
   "lineas": 271,
   "clases": [
    {
     "nombre": "APP_NOTIFICACIONES",
     "linea": 15,
     "metodos": [
      "__init__",
      "get_data",
      "dar_click_notificaciones",
      "verificar_pantalla_notificacion",
      "clickdesactivarnotificaciones",
      "clickactivarnotificaciones",
      "clickConfirmarApagarNotificaciones",
      "visualizabtnenviocorreodesactivado",
      "visualizarbtnenviocorreoactivado",
      "click_continuar_recibiendo_notificaciones",
      "validar_pantalla_no_afiliado",
      "validar_etiqueta_nuevo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "fw": "MOBILE",
   "nombre": "pages_appOlvideMiClave.py",
   "ext": ".py",
   "bytes": 9063,
   "capa": "pages",
   "lineas": 159,
   "clases": [
    {
     "nombre": "APP_OLVIDE",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "validacion_olvide_mi_clave",
      "ingresar_nro_doc",
      "ingresar_tarjeta",
      "ingresar_clave_cajero",
      "click_siguiente",
      "click_valida_identidad_correo",
      "validacion_mensaje_información_incorrecta",
      "click_regresar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "fw": "MOBILE",
   "nombre": "pages_appOlvideMiClave2.py",
   "ext": ".py",
   "bytes": 6507,
   "capa": "pages",
   "lineas": 130,
   "clases": [
    {
     "nombre": "APP_OLVIDE2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "validacion_pantalla_otp",
      "ingresa_otp_login",
      "validacion_bloqueo_otp",
      "click_X_bloqueo_otp"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "fw": "MOBILE",
   "nombre": "pages_appOlvideMiClave3.py",
   "ext": ".py",
   "bytes": 7022,
   "capa": "pages",
   "lineas": 129,
   "clases": [
    {
     "nombre": "APP_OLVIDE3",
     "linea": 15,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "ingresar_nueva_clave_internet",
      "ingresar_confirmacion_clave_internet",
      "click_crear_nueva_clave_internet",
      "validacion_Felicitacion_olvide",
      "click_ingresar_banca_movil"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "fw": "MOBILE",
   "nombre": "pages_appPagoPrestamos.py",
   "ext": ".py",
   "bytes": 9442,
   "capa": "pages",
   "lineas": 169,
   "clases": [
    {
     "nombre": "APP_PAGOPRESTAMOS",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_pago_prestamos",
      "seleccionar_opcion_pago",
      "click_seleccionarCuenta",
      "click_siguiente"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "fw": "MOBILE",
   "nombre": "pages_appPagoPrestamos2.py",
   "ext": ".py",
   "bytes": 7867,
   "capa": "pages",
   "lineas": 150,
   "clases": [
    {
     "nombre": "APP_PAGOPRESTAMOS2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_paso2",
      "boton_más_informacion",
      "btn_acepto_TYC",
      "acepto_tyc",
      "btn_pagar_prestamo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "fw": "MOBILE",
   "nombre": "pages_appPagoPrestamos3.py",
   "ext": ".py",
   "bytes": 2950,
   "capa": "pages",
   "lineas": 65,
   "clases": [
    {
     "nombre": "APP_PAGOPRESTAMOS3",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_constancia_pago_prestamo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appRegistro.py",
   "fw": "MOBILE",
   "nombre": "pages_appRegistro.py",
   "ext": ".py",
   "bytes": 14940,
   "capa": "pages",
   "lineas": 258,
   "clases": [
    {
     "nombre": "APP_REGISTRO",
     "linea": 20,
     "metodos": [
      "__init__",
      "get_data",
      "lecturaexcel",
      "inicializarWord",
      "click_registrar",
      "click_registrarme_con_mi_tarjeta_debito",
      "validacion_registrate",
      "ingresar_nro_doc",
      "ingresar_tarjeta",
      "ingresar_clave_cajero",
      "click_siguiente",
      "click_valida_identidad_correo",
      "esperar_pantalla_otp",
      "validacion_mensaje_información_incorrecta",
      "click_ojo2",
      "validacion_popup_no_tienes_correo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "fw": "MOBILE",
   "nombre": "pages_appRegistro3.py",
   "ext": ".py",
   "bytes": 12052,
   "capa": "pages",
   "lineas": 210,
   "clases": [
    {
     "nombre": "APP_REGISTRO3",
     "linea": 15,
     "metodos": [
      "__init__",
      "get_data",
      "ingresar_nueva_clave_internet",
      "ingresar_confirmacion_clave_internet",
      "ver_tyc",
      "acepto_tyc",
      "click_crear_nueva_clave_internet",
      "validacion_Felicitacion_registro",
      "click_ingresar_banca_movil",
      "validacion_registro_exitoso_quickwin",
      "click_ingresar_quickwin"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appToken.py",
   "fw": "MOBILE",
   "nombre": "pages_appToken.py",
   "ext": ".py",
   "bytes": 15885,
   "capa": "pages",
   "lineas": 269,
   "clases": [
    {
     "nombre": "APP_TOKEN",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validar_tyc_token",
      "click_tyc_token",
      "acepto_tyc",
      "click_activa_ahora_token",
      "validar_felicitaciones_token_activo",
      "clic_ir_al_inicio",
      "verificar_pantalla_visualizar_token",
      "validacion_animacion_token"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrasCuentas.py",
   "ext": ".py",
   "bytes": 14549,
   "capa": "pages",
   "lineas": 250,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTRASCUENTA",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacionAotrasCuentasMiBanco",
      "click_seleccionarUnaCuentaOrigen",
      "seleccionarCuenta",
      "ingresar_cuenta_destino",
      "seleccionar_tipo_moneda",
      "ingresar_monto",
      "click_siguiente",
      "validacion_mensaje_error_monto_minimo",
      "validacion_mensaje_error_monto_maximo",
      "validacion_mensaje_error_excede_saldo",
      "validacion_mensaje_error_no_se_puede_realizar_transf"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrasCuentas2.py",
   "ext": ".py",
   "bytes": 11055,
   "capa": "pages",
   "lineas": 204,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTRASCUENTA2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "verificacion_informacion",
      "click_transferir",
      "esperarPantallaOTP_Transf",
      "click_validar",
      "ingresa_otp_erroneo",
      "validacion_otp_erroneo",
      "click_boton_x"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrasCuentas3.py",
   "ext": ".py",
   "bytes": 5501,
   "capa": "pages",
   "lineas": 103,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTRASCUENTA3",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "verificacion_constancia",
      "guardar_numero_operacion",
      "boton_compartir_constancia"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCCI.py",
   "ext": ".py",
   "bytes": 12800,
   "capa": "pages",
   "lineas": 229,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCCI",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validacionAotrosBancos",
      "ingresar_cci",
      "click_transferencia_inmediata",
      "validacion_label_transferencia_inmediata",
      "ingresar_monto",
      "validacion_monto_minimo",
      "validacion_monto_maximo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCCI2.py",
   "ext": ".py",
   "bytes": 9875,
   "capa": "pages",
   "lineas": 175,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCCI2",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_paso2",
      "verifica_informacion_transferencia_cci",
      "boton_menos_informacion",
      "click_acepto_terminos_y_condiciones",
      "aceptar_tyc"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCCI3.py",
   "ext": ".py",
   "bytes": 11536,
   "capa": "pages",
   "lineas": 207,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCCI3",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "verificacion_page_constancia_cci",
      "guardar_numero_operacion",
      "verifica_constancia_cci",
      "compartir_constancia_cci",
      "boton_ir_inicio_cci"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCel.py",
   "ext": ".py",
   "bytes": 8235,
   "capa": "pages",
   "lineas": 152,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCEL",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "verificar_paso1_interoperabilidad",
      "validacionAotrosBancosCelular",
      "click_busca_contacto",
      "click_permitir_contacto",
      "ingresar_contacto",
      "elegir_celular_a_transferir"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCel2.py",
   "ext": ".py",
   "bytes": 10915,
   "capa": "pages",
   "lineas": 208,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCEL2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_paso2",
      "validacion_carga_celular",
      "ingresar_monto",
      "click_opcion_transferir",
      "seleccionar_opcion_transferir",
      "validacion_monto_max_diario"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCel3.py",
   "ext": ".py",
   "bytes": 9656,
   "capa": "pages",
   "lineas": 183,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCEL3",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "validacion_paso_3",
      "click_aceptar_Ups",
      "verificacion_informacion",
      "rbtn_acepto_TYC",
      "click_btn_acepto_tyc",
      "click_transferir",
      "esperarPantallaOTP_TransfCel"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasOtrosBancosCel4.py",
   "ext": ".py",
   "bytes": 5041,
   "capa": "pages",
   "lineas": 103,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASOTROSBANCOSCEL4",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "verificacion_constancia_transfCel_paso_4",
      "guardar_numero_operacion",
      "click_terminar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasPropias.py",
   "ext": ".py",
   "bytes": 13819,
   "capa": "pages",
   "lineas": 241,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASPROPIAS",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "validacionEntreMisCuentasMiBanco",
      "click_seleccionarUnaCuentaOrigen",
      "seleccionarCuentaOrigen",
      "click_seleccionarUnaCuentaDestino",
      "seleccionarCuentaDestino",
      "ingresar_monto",
      "validacion_mensaje_error_monto_cero",
      "validacion_ups"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "fw": "MOBILE",
   "nombre": "pages_appTransferenciasPropias2.py",
   "ext": ".py",
   "bytes": 5340,
   "capa": "pages",
   "lineas": 104,
   "clases": [
    {
     "nombre": "APP_TRANSFERENCIASPROPIAS2",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "verificacion_informacion",
      "click_terminar"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/util_mobile.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "fw": "MOBILE",
   "nombre": "pages_gmailOTP.py",
   "ext": ".py",
   "bytes": 15623,
   "capa": "pages",
   "lineas": 306,
   "clases": [
    {
     "nombre": "GMAIL_OTP",
     "linea": 17,
     "metodos": [
      "__init__",
      "get_data",
      "inicializar_driver_chrome",
      "abrir_gmail",
      "obtener_tipo_correo",
      "input_email",
      "click_siguiente",
      "input_password",
      "click_ultimocorreo",
      "extraerOTP_Login",
      "seleccionarCorreoDesembolso",
      "validacion_constancia_desembolso",
      "validacion_constancia_desembolso_urpi",
      "seleccionarCorreoPagoPrestamo",
      "validacion_constancia_pago_prestamo"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "fw": "MOBILE",
   "nombre": "pages_outlookOTP.py",
   "ext": ".py",
   "bytes": 40693,
   "capa": "pages",
   "lineas": 735,
   "clases": [
    {
     "nombre": "OUTLOOK_OTP",
     "linea": 16,
     "metodos": [
      "__init__",
      "get_data",
      "inicializar_driver_chrome",
      "abrir_Outlook",
      "refrescar_outlook",
      "input_email",
      "click_siguiente",
      "input_password",
      "click_ultimocorreo",
      "click_correo_registro",
      "click_correo_transferencia",
      "extraerOTP_Login",
      "cerrarDriver",
      "validacion_constancia_cambio_clave",
      "validacion_constancia_registro",
      "seleccionarCorreoCancelacion",
      "seleccionarCorreoConfirmacion",
      "validarCorreoConfirmacion",
      "validacion_constancia_transferencia_propias",
      "validacion_constancia_transferencia_otras_cuentas",
      "seleccionarCorreoDesembolso",
      "validacion_constancia_desembolso",
      "validacion_constancia_desembolso_urpi",
      "seleccionarCorreoPagoPrestamo",
      "validacion_constancia_pago_prestamo",
      "click_correo_transferencia_celular",
      "validacion_constancia_transferencia_otras_bancos_cel",
      "click_correo_transferencia_cci",
      "validacion_constancia_transferencia_otras_bancos_cci"
     ]
    }
   ],
   "funciones": [],
   "imports": [
    "MOBILE/src/test/library/excel_reader.py",
    "MOBILE/src/test/library/word_generate.py",
    "MOBILE/src/test/pages/Objects/excelObjects.py"
   ],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
    "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
    "MOBILE/src/test/features/steps/steps_utilitarios.py"
   ]
  },
  {
   "id": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "fw": "MOBILE",
   "nombre": "excelObjects.py",
   "ext": ".py",
   "bytes": 1311,
   "capa": "objects",
   "lineas": 52,
   "clases": [],
   "funciones": [],
   "imports": [],
   "steps": [],
   "usado_por": [
    "MOBILE/src/test/pages/pages_appAperturaCta.py",
    "MOBILE/src/test/pages/pages_appBasePage.py",
    "MOBILE/src/test/pages/pages_appBasePagos.py",
    "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
    "MOBILE/src/test/pages/pages_appCancelarCta.py",
    "MOBILE/src/test/pages/pages_appCancelarCta2.py",
    "MOBILE/src/test/pages/pages_appCuenta.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
    "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
    "MOBILE/src/test/pages/pages_appLogin.py",
    "MOBILE/src/test/pages/pages_appMiPerfil.py",
    "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
    "MOBILE/src/test/pages/pages_appMovimiento.py",
    "MOBILE/src/test/pages/pages_appNotificaciones.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
    "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
    "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
    "MOBILE/src/test/pages/pages_appRegistro.py",
    "MOBILE/src/test/pages/pages_appRegistro3.py",
    "MOBILE/src/test/pages/pages_appToken.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
    "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
    "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
    "MOBILE/src/test/pages/pages_gmailOTP.py",
    "MOBILE/src/test/pages/pages_outlookOTP.py"
   ]
  },
  {
   "id": "MOBILE/src/test/resources/Plantilla.docx",
   "fw": "MOBILE",
   "nombre": "Plantilla.docx",
   "ext": ".docx",
   "bytes": 33646,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "MOBILE/src/test/resources/data/excel/Clientes para uso.xlsx",
   "fw": "MOBILE",
   "nombre": "Clientes para uso.xlsx",
   "ext": ".xlsx",
   "bytes": 10012,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Hoja1",
     "columnas": [
      "doc",
      "tarjeta",
      "clave",
      "correo",
      "Observaciones"
     ]
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/data/excel/Data-v2.xlsx",
   "fw": "MOBILE",
   "nombre": "Data-v2.xlsx",
   "ext": ".xlsx",
   "bytes": 436359,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Login",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "OlvideMiClave",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet"
     ]
    },
    {
     "hoja": "Registro",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet",
      "password"
     ]
    },
    {
     "hoja": "ActivarConfirmacion",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "MiPerfil",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "ConsultasYMovimientos",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "aliasCuenta",
      "nroOperacion",
      "aliasOperacion",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "AperturaCta",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook",
      "tipoCuenta",
      "Moneda"
     ]
    },
    {
     "hoja": "CancelacionCta",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciasOtrasCuentas",
     "columnas": [
      "id",
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaEntreMisCuentas",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoEAT",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Monto",
      "Dia a Pagar",
      "Motivo Prestamo",
      "Cuotas",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoURPI",
     "columnas": [
      "Ejecutar",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "Flujos",
     "columnas": []
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/data/excel/Data.xlsx",
   "fw": "MOBILE",
   "nombre": "Data.xlsx",
   "ext": ".xlsx",
   "bytes": 43993,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Login",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "OlvideMiClave",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet"
     ]
    },
    {
     "hoja": "Registro",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet",
      "password"
     ]
    },
    {
     "hoja": "ActivarConfirmacion",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "MiPerfil",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "ConsultasYMovimientos",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "aliasCuenta",
      "nroOperacion",
      "aliasOperacion",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "AperturaCta",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook",
      "tipoCuenta",
      "Moneda"
     ]
    },
    {
     "hoja": "CancelacionCta",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciasOtrasCuentas",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaEntreMisCuentas",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoEAT",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Monto",
      "Dia a Pagar",
      "Motivo Prestamo",
      "Cuotas",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoURPI",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "Flujos",
     "columnas": []
    },
    {
     "hoja": "PagoPrestamos",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Opcion Pago",
      "Otro monto",
      "Cuenta Origen",
      "correo",
      "contraseña outlook"
     ]
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/data/excel/DataNoHappy.xlsx",
   "fw": "MOBILE",
   "nombre": "DataNoHappy.xlsx",
   "ext": ".xlsx",
   "bytes": 440130,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Login",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "OlvideMiClave",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet"
     ]
    },
    {
     "hoja": "Registro",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet",
      "password"
     ]
    },
    {
     "hoja": "ActivarConfirmacion",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "AperturaCta",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook",
      "tipoCuenta",
      "Moneda"
     ]
    },
    {
     "hoja": "CancelacionCta",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaOtrosBancosCCI",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "CCI",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaOtrosBancosCel",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Contacto",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciasOtrasCuentas",
     "columnas": [
      "Nro",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaEntreMisCuentas",
     "columnas": [
      "Nro",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "MiPerfil",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoEAT",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Monto",
      "Dia a Pagar",
      "Motivo Prestamo",
      "Cuotas",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "Flujos",
     "columnas": []
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/data/excel/Data_Regresion.xlsx",
   "fw": "MOBILE",
   "nombre": "Data_Regresion.xlsx",
   "ext": ".xlsx",
   "bytes": 58381,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Login",
     "columnas": [
      "Id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "OlvideMiClave",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet"
     ]
    },
    {
     "hoja": "Registro",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "Tarjeta",
      "Clave Cajero",
      "correo",
      "contraseña outlook",
      "nueva clave internet",
      "confirmacion clave internet",
      "password"
     ]
    },
    {
     "hoja": "Notificaciones",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "ActivarConfirmacion",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "MiPerfil",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "ConsultasYMovimientos",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "aliasCuenta",
      "nroOperacion",
      "aliasOperacion",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "AperturaCta",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "correo",
      "contraseña outlook",
      "tipoCuenta",
      "Moneda"
     ]
    },
    {
     "hoja": "CancelacionCta",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "nroCuenta",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaOtrosBancosCCI",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "CCI",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaOtrosBancosCel",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Contacto",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook",
      "CCI"
     ]
    },
    {
     "hoja": "TransferenciasOtrasCuentas",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Moneda",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "TransferenciaEntreMisCuentas",
     "columnas": [
      "id",
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Cuenta Origen",
      "Cuenta Destino",
      "Monto",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoEAT",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Monto",
      "Dia a Pagar",
      "Motivo Prestamo",
      "Cuotas",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "DesembolsoURPI",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Seguro",
      "Cuenta a Desembolsar",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "PagoPrestamos",
     "columnas": [
      "Ejecutar",
      "Caso de Prueba",
      "Escenario",
      "Precondiciones",
      "Resultado Esperado",
      "Nro Doc",
      "password",
      "Opcion Pago",
      "Otro monto",
      "Cuenta Origen",
      "correo",
      "contraseña outlook"
     ]
    },
    {
     "hoja": "Flujos",
     "columnas": []
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/log/log.xlsx",
   "fw": "MOBILE",
   "nombre": "log.xlsx",
   "ext": ".xlsx",
   "bytes": 9805,
   "capa": "resources",
   "lineas": 0,
   "hojas": [
    {
     "hoja": "Hoja1",
     "columnas": [
      "ID",
      "SCENARIO",
      "FECHA",
      "HORA",
      "TIMER",
      "ESTADO",
      "FRAMEWORK",
      "HOSTNAME",
      "Device_Name",
      "uid",
      "App"
     ]
    }
   ]
  },
  {
   "id": "MOBILE/src/test/resources/template/Plantilla2.docx",
   "fw": "MOBILE",
   "nombre": "Plantilla2.docx",
   "ext": ".docx",
   "bytes": 66363,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "MOBILE/src/test/resources/template/X.docx",
   "fw": "MOBILE",
   "nombre": "X.docx",
   "ext": ".docx",
   "bytes": 43778,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "MOBILE/src/test/resources/template_html/icon.ico",
   "fw": "MOBILE",
   "nombre": "icon.ico",
   "ext": ".ico",
   "bytes": 169901,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "MOBILE/src/test/resources/template_html/logo_tsoft.png",
   "fw": "MOBILE",
   "nombre": "logo_tsoft.png",
   "ext": ".png",
   "bytes": 44205,
   "capa": "resources",
   "lineas": 0
  },
  {
   "id": "MOBILE/src/test/resources/template_html/main.js",
   "fw": "MOBILE",
   "nombre": "main.js",
   "ext": ".js",
   "bytes": 2912,
   "capa": "resources",
   "lineas": 61
  },
  {
   "id": "MOBILE/src/test/resources/template_html/overview-features.html",
   "fw": "MOBILE",
   "nombre": "overview-features.html",
   "ext": ".html",
   "bytes": 21879,
   "capa": "resources",
   "lineas": 513
  },
  {
   "id": "MOBILE/src/test/resources/template_html/report-feature.html",
   "fw": "MOBILE",
   "nombre": "report-feature.html",
   "ext": ".html",
   "bytes": 13660,
   "capa": "resources",
   "lineas": 200
  },
  {
   "id": "MOBILE/src/test/resources/template_html/style.css",
   "fw": "MOBILE",
   "nombre": "style.css",
   "ext": ".css",
   "bytes": 4359,
   "capa": "resources",
   "lineas": 245
  }
 ],
 "aristas": [
  {
   "de": "API/src/test/features/environment.py",
   "a": "API/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/environment.py",
   "a": "API/src/test/library/util_api.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/environment.py",
   "a": "API/src/test/library/utils.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/environment.py",
   "a": "API/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/steps/api_steps.py",
   "a": "API/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/steps/api_steps.py",
   "a": "API/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "API/src/test/features/api_test.feature",
   "a": "API/src/test/features/steps/api_steps.py",
   "tipo": "feature"
  },
  {
   "de": "WEB/src/test/features/environment.py",
   "a": "WEB/src/test/library/db_connection.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/environment.py",
   "a": "WEB/src/test/library/util_web.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/environment.py",
   "a": "WEB/src/test/library/utils.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/environment.py",
   "a": "WEB/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/environment.py",
   "a": "WEB/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/steps/steps_login.py",
   "a": "WEB/src/test/pages/pageDemoLogin.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/steps/steps_login.py",
   "a": "WEB/src/test/pages/pageDemoRegistro.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/steps/steps_registro.py",
   "a": "WEB/src/test/pages/pageDemoRegistro.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/library/db_connection.py",
   "a": "WEB/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoLogin.py",
   "a": "WEB/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoLogin.py",
   "a": "WEB/src/test/library/util_web.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoLogin.py",
   "a": "WEB/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoLogin.py",
   "a": "WEB/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoRegistro.py",
   "a": "WEB/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoRegistro.py",
   "a": "WEB/src/test/library/util_web.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoRegistro.py",
   "a": "WEB/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/pages/pageDemoRegistro.py",
   "a": "WEB/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "WEB/src/test/features/demoWeb.feature",
   "a": "WEB/src/test/features/steps/steps_login.py",
   "tipo": "feature"
  },
  {
   "de": "WEB/src/test/features/demoWeb.feature",
   "a": "WEB/src/test/features/steps/steps_registro.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/config_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/db_connection.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/storage_connection.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/utils.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/environment.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appToken.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_appToken.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "a": "MOBILE/src/test/pages/pages_appToken.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_appToken.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appNotificaciones.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appBasePagos.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appCuenta.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appBasePage.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appLogin.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "a": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/library/storage_connection.py",
   "a": "MOBILE/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/library/util_mobile.py",
   "a": "MOBILE/src/test/library/variables.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/library/util_mobile.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appAperturaCta.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePage.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePage.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePage.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePage.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePagos.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePagos.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBasePagos.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appBaseTransferencias.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCancelarCta2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCuenta.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCuenta.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCuenta.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appCuenta.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoEAT3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appDesembolsoURPI3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appLogin.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appLogin.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appLogin.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appLogin.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMiPerfil.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appModoDeConfirmacion.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appMovimiento.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appNotificaciones.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appNotificaciones.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appNotificaciones.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appOlvideMiClave3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appPagoPrestamos3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appRegistro3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appToken.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appToken.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appToken.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appToken.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrasCuentas3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCCI3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel3.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasOtrosBancosCel4.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "a": "MOBILE/src/test/library/util_mobile.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_appTransferenciasPropias2.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_gmailOTP.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "a": "MOBILE/src/test/library/excel_reader.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "a": "MOBILE/src/test/library/word_generate.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/pages/pages_outlookOTP.py",
   "a": "MOBILE/src/test/pages/Objects/excelObjects.py",
   "tipo": "import"
  },
  {
   "de": "MOBILE/src/test/features/appApertura.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appApertura.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appAperturaNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appAperturaNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appAperturaNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacion.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoAperturaCta.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacion.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacion.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacionNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCta.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacionNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoCancelacionCtaNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appCancelacionNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appConsultaSaldosMovimientos.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appConsultaSaldosMovimientos.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoEAT.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoEAT.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoEATNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoEATNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoURPI.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoEAT.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoURPI.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoDesembolsoURPI.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appDesembolsoURPI.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLogin.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLogin.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLogin.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLoginNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLoginNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogin.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appLoginNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appMiPerfil.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appMiPerfil.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appModoConfirmacion.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appModoConfirmacion.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appNotificaciones.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoConsultaSaldosMovimientos.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appNotificaciones.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoMiPerfil.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appNotificaciones.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoModoConfirmacion.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appNotificaciones.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoNotificación.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appNotificaciones.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClave.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClave.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClave.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClave.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoOlvideClaveNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appOlvideMiClaveNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appPagoPrestamos.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoPagoPrestamos.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appPagoPrestamos.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appRegistro.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoLogiNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appRegistro.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appRegistro.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appRegistroNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoRegistro.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appRegistroNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoRegistroNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropias.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropias.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropias.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasCuentasPropiasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentas.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentas.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentas.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrasCuentasNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfPropiasNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrasCuentasNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCI.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCI.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCINoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCCINoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCCI.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCel.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCel.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCelNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_appMiBancoTransfOtrosBancosCelNoHappy.py",
   "tipo": "feature"
  },
  {
   "de": "MOBILE/src/test/features/appTransferenciasOtrosBancosCelNoHappy.feature",
   "a": "MOBILE/src/test/features/steps/steps_utilitarios.py",
   "tipo": "feature"
  }
 ],
 "stats": {
  "API": {
   "archivos": 24,
   "python": 9,
   "lineas_py": 1034,
   "features": 1,
   "escenarios": 1,
   "pasos_definidos": 4,
   "clases_page": 0,
   "funciones": 46,
   "hojas_excel": 2,
   "por_capa": {
    "config": 4,
    "library": 7,
    "feature": 1,
    "hooks": 1,
    "steps": 1,
    "resources": 10
   }
  },
  "WEB": {
   "archivos": 32,
   "python": 14,
   "lineas_py": 1256,
   "features": 1,
   "escenarios": 2,
   "pasos_definidos": 10,
   "clases_page": 2,
   "funciones": 76,
   "hojas_excel": 3,
   "por_capa": {
    "config": 6,
    "docs": 1,
    "feature": 1,
    "hooks": 1,
    "steps": 2,
    "library": 7,
    "pages": 2,
    "objects": 2,
    "resources": 10
   }
  },
  "MOBILE": {
   "archivos": 126,
   "python": 80,
   "lineas_py": 14830,
   "features": 26,
   "escenarios": 123,
   "pasos_definidos": 237,
   "clases_page": 41,
   "funciones": 762,
   "hojas_excel": 59,
   "por_capa": {
    "docs": 1,
    "config": 4,
    "feature": 26,
    "hooks": 1,
    "steps": 26,
    "library": 11,
    "pages": 41,
    "objects": 1,
    "resources": 15
   }
  }
 }
};
