# Nodepop Practice

Aplicación web desarrollada con Node.js, Express y MongoDB para la gestión de productos.

---

## 🚀 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Adyanna/Nodepop_practice.git
cd Nodepop_practice
```

Instalar dependencias:

```bash
npm install
```

---
## ⚙️ Configuración

Crear un archivo `.env` en la raíz del proyecto usando como base `.env.example`.

Ejemplo:

```env
MONGO_URI=mongodb://localhost:27017/nodepop
MONGODB_NONSRV=
SESSION_SECRET=tu_secreto
```

### 🔗 Tipos de conexión a MongoDB

MongoDB permite dos tipos de cadenas de conexión:

- **SRV** → `mongodb+srv://...` (usado comúnmente en MongoDB Atlas)
- **No SRV** → `mongodb://...` (conexión tradicional)

En este proyecto se utiliza **No SRV** por defecto.  
Sin embargo, puedes cambiarlo fácilmente a SRV si utilizas MongoDB Atlas u otro servicio en la nube.

---

## 🗄️ Base de Datos

Crear una base de datos en MongoDB con el nombre:

```
nodepop
```

---

## 🌱 Inicializar datos (seed)

```bash
npm run seed:dev
```

Esto creará usuarios y productos de prueba.

---

## ▶️ Ejecutar la aplicación

```bash
npm run start
```

La aplicación estará disponible en:

```
http://localhost:3000
```

---

## 👤 Usuario de prueba

```
Email: carlos.quispe@gmail.com
Password: 123456
```

---

## 📌 Notas

- Asegúrate de tener MongoDB en ejecución y autoriza el acceso por IP.
- El archivo `.env` no está incluido en el repositorio por seguridad.