import bcrypt

# Hashear una contraseña
def hash_password(password: str) -> bytes:
    # Genera una salt y aplica el hash a la contraseña
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password.encode(), salt)
    return hashed_password

# Verificar una contraseña
def check_password(stored_hash: bytes, password: str) -> bool:
    # Compara la contraseña con el hash almacenado
    return bcrypt.checkpw(password.encode(), stored_hash)

# Ejemplo de uso
if __name__ == "__main__":
    # Password en texto plano
    password = "hola2024"
    
    # Hashear y almacenar la contraseña
    hashed_password = hash_password(password)
    print("Contraseña hasheada:", hashed_password)

    # Verificar la contraseña ingresada por el usuario
    is_correct = check_password(hashed_password, "mi_contraseña_segura")
    print("¿Contraseña correcta?", is_correct)

    is_correct = check_password(hashed_password, "hola2024")
    print("¿Contraseña correcta?", is_correct)

