import configparser
from sqlalchemy import create_engine, MetaData
from sqlalchemy.orm import sessionmaker
from datetime import datetime
from azure.identity import DefaultAzureCredential
from azure.keyvault.secrets import SecretClient
from src.test.library.variables import *

def get_key_secrets():
    # Configuración de la conexión a la base de datos
    config = configparser.ConfigParser()
    config.read('database.ini')
    db_config = config['database']

    server = db_config.get('server_name')
    secret_name_username = db_config.get('secret_name_username')
    secret_name_password = db_config.get('secret_name_password')
    database = db_config.get('database_name')
    table_name = db_config.get('database_table_name')
    key_vault_name = db_config.get('key_vault_name')
    
    KVUri = f"https://{key_vault_name}.vault.azure.net"
    credential = DefaultAzureCredential()
    client = SecretClient(vault_url=KVUri, credential=credential)

    retrieved_username = client.get_secret(secret_name_username)
    retrieved_password = client.get_secret(secret_name_password)

    return retrieved_username.value, retrieved_password.value, server, database, table_name

def get_db_connection():
    username, password, server, database, table_name = get_key_secrets()
    connection_string = (
        f"mssql+pyodbc://{username}:{password}@{server}:1433/{database}"
        "?driver=ODBC+Driver+18+for+SQL+Server&Connection+Timeout=30"
    )

    engine = create_engine(connection_string)
    metadata = MetaData()
    metadata.reflect(bind=engine)

    test_results = metadata.tables.get(table_name)
    print("Connection to the database established")

    return test_results, connection_string

def save_to_db(context, scenario):
    try:
        test_results = context.test_results
        connection_string = context.connection_string
        scenario_name = scenario.name
        fecha = datetime.now().strftime("%Y-%m-%d")
        hora = datetime.now().strftime("%H:%M:%S")
        framework = "Web"
        hostname = context.hostname

        row_data = {
            'Escenario': scenario_name,
            'Fecha': fecha,
            'Hora': hora,
            'Duración': context.timer.total_seconds(),
            'Estado': context.estado,
            'Framework': framework,
            'Hostname': hostname
        }
        print(f"Row data to insert: {row_data}")

        ins = test_results.insert().values(row_data)
        engine = create_engine(connection_string)
        conn = engine.connect()
        conn.execute(ins)
        conn.commit()
        conn.close()

        print("Data inserted successfully")
    except Exception as e:
        print(f"Error al conectar o ejecutar la consulta en la base de datos: {e}")
        raise