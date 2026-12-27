# JWT Playground – Probador de API de Autenticación

JWT Playground es una aplicación web que permite interactuar con una API REST de autenticación basada en tokens JWT. Proporciona una interfaz para probar operaciones de autenticación, gestionar sesiones, acceder a recursos protegidos e inspeccionar las respuestas de la API.

El proyecto está desarrollado con JavaScript, HTML y CSS, sin depender de un framework frontend. Su arquitectura está diseñada para ser independiente de la tecnología utilizada en el backend, permitiendo conectarse a diferentes implementaciones de API REST mediante la configuración de sus endpoints y contratos HTTP.

Actualmente, está configurado para trabajar con [SpringBoot-JWT-Template](https://github.com/MarcpTr/SpringBoot-JWT-Template), que actúa como implementación de referencia.

## Características

### Autenticación

- Registro de usuarios.
- Inicio de sesión mediante nombre de usuario o correo electrónico.
- Renovación de tokens de acceso.
- Gestión de las respuestas de autenticación.

### Gestión de sesiones

- Consultar las sesiones activas.
- Revocar una sesión individual.
- Revocar todas las sesiones.

### Recursos protegidos

- Crear notas.
- Consultar las notas disponibles.
- Enviar solicitudes autenticadas mediante tokens Bearer.

### Herramientas para desarrolladores

- Decodificación local de tokens JWT.
- Inspección de cabeceras y contenido de los tokens.
- Visualización de respuestas JSON.
- Exploración de objetos y estructuras JSON anidadas.
- Copia de valores y respuestas al portapapeles.
- Visualización de códigos de estado HTTP.
- Gestión centralizada de solicitudes y errores HTTP.

> **Nota:** el decodificador JWT únicamente interpreta el contenido del token. No verifica su firma ni garantiza su autenticidad o validez.

## Tecnologías del frontend

El frontend utiliza tecnologías web estándar, sin depender de un framework específico.

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la aplicación |
| CSS3 | Estilos e interfaz de usuario |
| JavaScript (ES Modules) | Lógica y organización del código |
| Fetch API | Comunicación con la API REST |
| JSON | Intercambio y tratamiento de datos |
| Clipboard API | Copia de valores al portapapeles |

## Arquitectura

La aplicación está organizada en módulos JavaScript con responsabilidades diferenciadas.

```text
jwt-playground/
├── index.html
├── style.css
├── main.js
├── authForms.js
├── http.js
├── renderer.js
└── jwtPlayground.js
```

### Responsabilidades de los módulos

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Estructura principal de la aplicación |
| `style.css` | Estilos y presentación visual |
| `main.js` | Inicialización y configuración de la aplicación |
| `authForms.js` | Creación y configuración de formularios para solicitudes HTTP |
| `http.js` | Cliente HTTP centralizado basado en Fetch API |
| `renderer.js` | Representación e interacción con respuestas JSON |
| `jwtPlayground.js` | Decodificación local de tokens JWT |

La separación por módulos permite mantener diferenciadas la configuración de las solicitudes, la comunicación HTTP, la representación de datos y la interfaz de usuario.

## Compatibilidad con backends

JWT Playground está diseñado para ser independiente del lenguaje de programación y del framework utilizado en el backend.

La comunicación se realiza mediante solicitudes HTTP estándar y datos JSON. El frontend no necesita conocer la tecnología interna del servidor: únicamente necesita que la API exponga endpoints y contratos compatibles con las operaciones que utiliza la aplicación.

La integración se basa principalmente en configurar:

- URL base de la API.
- Rutas de los endpoints.
- Métodos HTTP.
- Cabeceras de las solicitudes.
- Parámetros y cuerpos de las peticiones.
- Formato de las respuestas.

Por tanto, puede adaptarse a diferentes implementaciones de backend, independientemente de que estén desarrolladas con Java, PHP, Python, Node.js u otras tecnologías.

La compatibilidad dependerá de que la API proporcione los endpoints y formatos esperados, o de que se adapten las configuraciones y los mapeos correspondientes.

### Backend de referencia

Actualmente, el proyecto está configurado para trabajar con:

**[SpringBoot-JWT-Template](https://github.com/MarcpTr/SpringBoot-JWT-Template)**

Este repositorio contiene la implementación de backend utilizada como referencia para desarrollar y probar JWT Playground.

| Tecnología | Responsabilidad |
|---|---|
| Java 17 | Lenguaje de programación |
| Spring Boot 3 | Framework para la API REST |
| Spring Security 6 | Autenticación y autorización |
| JWT | Autenticación basada en tokens |
| Spring Data JPA | Persistencia de datos |
| MariaDB | Base de datos relacional |

Estas tecnologías pertenecen exclusivamente al backend de referencia. El frontend no depende de ellas.

## Integración con la API

La configuración actual contempla las siguientes operaciones:

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registro de usuarios |
| POST | `/api/auth/login` | Inicio de sesión |
| POST | `/api/auth/refresh` | Renovación del token |
| GET | `/api/sessions` | Consulta de sesiones |
| DELETE | `/api/sessions/{id}` | Revocación de una sesión |
| DELETE | `/api/sessions` | Revocación de todas las sesiones |
| POST | `/api/notes` | Creación de una nota |
| GET | `/api/notes` | Consulta de notas |

Las operaciones que requieren autenticación utilizan el encabezado:

```http
Authorization: Bearer <access_token>
```

Los endpoints y métodos indicados corresponden al contrato previsto para el backend de referencia. Si se modifica la API o se conecta otra implementación, será necesario ajustar la configuración correspondiente.

## Instalación y ejecución

### Requisitos

- Navegador web moderno.
- Python o cualquier servidor HTTP estático.
- Una API REST compatible y accesible.

### 1. Clonar el repositorio

```bash
git clone https://github.com/MarcpTr/JWT-Playground.git
cd JWT-Playground
```

### 2. Configurar la API

Configura la URL base del backend en la configuración utilizada por la aplicación, actualmente definida en `main.js`.

Ejemplo:

```javascript
const API_BASE_URL = "https://jwt.marcpericot.es";
```

Si deseas conectar otra API, tendrás que adaptar también los endpoints, métodos HTTP, cabeceras y formatos de datos cuando su contrato sea diferente.

### 3. Ejecutar la aplicación

Puedes utilizar el servidor HTTP integrado de Python:

```bash
python -m http.server 5500
```

Abre la siguiente dirección en el navegador:

```text
http://localhost:5500
```

También puedes utilizar cualquier otro servidor HTTP estático compatible con módulos JavaScript.

## Demo

La aplicación está disponible en:

**https://api-playground.marcpericot.es/**

La API de referencia está desplegada en:

**https://jwt.marcpericot.es**
