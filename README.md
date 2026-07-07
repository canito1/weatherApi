Proyecto de ejemplo - Cliente Angular para WeatherAPI

Instrucciones rápidas:

1. Regístrate en https://www.weatherapi.com/ y obtén tu API Key gratuita.
2. Abre `src/environments/environment.ts` y reemplaza `YOUR_API_KEY_HERE` por tu API Key.
3. Copia `src/app/weather.service.ts`, `src/app/app.component.*` al proyecto Angular existente.
4. Asegúrate de importar `HttpClientModule` y `FormsModule` en `AppModule`:

```ts
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
```

5. Ejecuta la aplicación con `ng serve` y abre `http://localhost:4200`.

Notas:
- WeatherAPI espera la API Key en el query param `key` según su documentación; el servicio usa `HttpParams` para incluirla.
- El requisito pedía crear un `HttpHeaders` — el servicio crea un objeto `HttpHeaders` para propósitos de ejemplo.
