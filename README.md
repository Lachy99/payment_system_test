# Sistema de Pagos - Prueba Técnica

Este proyecto es una implementación de un sistema básico de pagos como parte de una prueba técnica. Consiste en una API RESTful desarrollada en Node.js, un microservicio de procesamiento de pagos en Python y una base de datos PostgreSQL.

## Características

- **Gestión de Usuarios:** Crear y consultar usuarios.
- **Gestión de Tarjetas:** Registrar tarjetas de crédito ficticias asociadas a un usuario.
- **Procesamiento de Pagos:** Crear transacciones que son validadas por un servicio externo en Python.
- **Historial de Transacciones:** Consultar el historial de pagos de un usuario específico.
- **Arquitectura RESTful:** La API sigue las mejores prácticas del diseño REST, utilizando los métodos HTTP estándar sobre recursos bien definidos.

---

## Stack Tecnológico

- **Backend API:** Node.js, Express.js
- **Servicio de Pagos:** Python, Flask
- **Base de Datos:** PostgreSQL
- **Cliente de BD (Node):** `pg`
- **Cliente HTTP (Node):** `axios`
- **Validación:** `joi`

---

## Prerrequisitos

Antes de comenzar, asegúrate de tener instalado el siguiente software en tu sistema:

- [Node.js](https://nodejs.org/) (se recomienda v18.x o superior)
- [Python](https://www.python.org/) (se recomienda v3.9 o superior)
- [PostgreSQL](https://www.postgresql.org/download/) (servidor local)
- [Postman](https://www.postman.com/downloads/) (para probar la API)

---

## Instalación y Ejecución

Sigue estos pasos para levantar el proyecto en tu entorno local.

### Clonar el Repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_DIRECTORIO>
```

### Configuración de la Base de Datos (PostgreSQL)

Es necesario tener un servidor de PostgreSQL ejecutándose localmente.

1.  Abre tu herramienta de gestión de PostgreSQL (como `pgAdmin`).

2.  Crea una nueva base de datos. Por defecto, la aplicación buscará una llamada `payment_system`.

    ```sql
    CREATE DATABASE payment_system;
    ```

3.  Una vez creada y conectada a la base de datos, ejecuta el script `init.sql` (ubicado en la raíz del proyecto) para crear las tablas y relaciones necesarias.

### Configuración de la API (Node.js)

1.  Navega al directorio de la API:
    ```bash
    cd api_nodejs
    ```
2.  Crea una copia del archivo de ejemplo de variables de entorno:
    ```bash
    cp .env.example .env
    ```
3.  Abre el nuevo archivo `.env` y **modifica los valores** de la base de datos (`DB_USER`, `DB_PASSWORD`, etc.) para que coincidan con tu configuración local de PostgreSQL.
4.  Instala todas las dependencias del proyecto:
    ```bash
    npm install
    ```

### Configuración del Servicio de Pagos (Python)

1.  Navega al directorio del servicio en Python:
    ```bash
    cd servicio_python
    ```
2.  Crea un entorno virtual para aislar las dependencias:
    ```bash
    python -m venv .venv
    ```
3.  Activa el entorno virtual:
    - **En Windows:** `.\.venv\Scripts\activate`
    - **En macOS/Linux:** `source .venv/bin/activate`
4.  Instala las dependencias de Python desde el archivo `requirements.txt`:
    ```bash
    pip install -r requirements.txt
    ```

### Levantar la Aplicación

Necesitarás **dos terminales separadas** para ejecutar ambos servicios simultáneamente.

- **Terminal 1: Iniciar la API (Node.js)**

  ```bash
  # Asegúrate de estar en el directorio 'api_nodejs'
  npm run dev
  ```

  La API estará escuchando en `http://localhost:3000`.

- **Terminal 2: Iniciar el Servicio de Pagos (Python)**

  ```bash
  # Asegúrate de estar en el directorio 'servicio_python'
  # y con el entorno virtual activado
  flask run
  ```

  El servicio de Python estará escuchando en `http://localhost:5000`.

---

## Pruebas y Endpoints de la API

Se incluye un archivo de colección de Postman (`payment_sistem_test.postman_collection.json`) en la raíz del proyecto para facilitar las pruebas. Puedes importarlo directamente en Postman.

A continuación se detallan los endpoints principales:

### Usuarios (`/api/users`)

- **`POST /`**: Crea un nuevo usuario.
  - **Body:** `{ "nombre": "Satoshi Nakamoto", "email": "satoshi@gmx.com" }`
- **`GET /`**: Obtiene una lista de todos los usuarios.

### Tarjetas (`/api/cards`)

- **`POST /`**: Registra una nueva tarjeta para un usuario.
  - **Body:** `{ "userId": 1, "numero_tarjeta": "4242424242424242", "fecha_expiracion": "12/28", "cvv": "123" }`
- **`GET /`**: Obtiene todas una lista de todas las tarjetas.
- **`GET /?userId=:userId`**: Obtiene las tarjetas de un usuario específico.
  - **Ejemplo:** `GET /api/cards?userId=1`

### Pagos (`/api/payments`)

- **`POST /`**: Inicia el proceso para crear un nuevo pago.
  - **Body:** `{ "userId": 1, "cardId": 1, "monto": 99.99 }`
- **`GET /?userId=:userId`**: Obtiene el historial de pagos de un usuario específico.
  - **Ejemplo:** `GET /api/payments?userId=1`
