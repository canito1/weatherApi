
Contexto
Una empresa desarrollará una aplicación para consultar el estado del tiempo en diferentes ciudades. Para acceder a la información meteorológica, WeatherAPI requiere que cada solicitud sea autenticada mediante una API Key.
Como desarrollador Front-End, debes implementar una aplicación en Angular que consuma esta API utilizando HttpClient y HttpHeaders.
Objetivo
Desarrollar una aplicación Angular que autentique las solicitudes HTTP mediante HttpHeaders y muestre información del clima de una ciudad.
API
WeatherAPI
https://www.weatherapi.com/docs/
Requisitos
Parte 1. Obtener la API Key
1.
Registrarse gratuitamente en WeatherAPI.
2.
Obtener la API Key proporcionada por la plataforma.
Parte 2. Crear el servicio
Crear un servicio llamado: weatherService que permita consumir el endpoint de clima actual.
Parte 3. Configurar los Headers
Crear un objeto HttpHeaders para enviar la API Key según la forma de autenticación indicada por la documentación de la API.
Parte 4. Implementar la búsqueda
El usuario deberá ingresar el nombre de una ciudad.
Ejemplos:
•
Lima
•
Cusco
•
Arequipa
•
Iquitos
Al presionar el botón Buscar, la aplicación deberá consultar la API.
Parte 5. Mostrar la información
Visualizar:
•
Nombre de la ciudad
•
País
•
Temperatura actual (°C)
•
Estado del clima
•
Humedad
•
Velocidad del viento
•
Ícono del clima