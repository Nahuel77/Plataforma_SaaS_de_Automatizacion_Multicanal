# Documento de Requerimientos

## Plataforma SaaS de Automatización Multicanal

**Versión:** 1.0  
**Estado:** Diseño inicial  
**Enfoque:** Monolito modular escalable (Node.js + TypeScript)

---

# 1. Objetivo

Desarrollar una plataforma SaaS multicliente (multi-tenant) para automatizar la comunicación entre empresas y sus clientes mediante canales como WhatsApp e Instagram.

El sistema debe permitir:

- Gestión de conversaciones
- Automatización de respuestas
- Gestion de turnos (ajenda, reserva y cambios)
- Envío de campañas
- Gestión de contactos
- Historial completo de mensajes
- Escalabilidad de 20 a 500+ clientes sin rediseño arquitectónico

---

# 2. Objetivos de negocio

## Fase inicial (0–20 clientes)

- Validación del producto
- Bajo costo operativo
- Iteración rápida
- Infraestructura simple

## Fase intermedia (20–100 clientes)

- Monetización estable
- Planes de suscripción
- Automatización de procesos
- Observabilidad básica

## Fase de escalado (100–500+ clientes)

- Escalado horizontal de API y workers
- Optimización de base de datos
- Separación de componentes críticos
- Alta disponibilidad básica

---

# 3. Aclaraciones de terminologia tecnica

- En el sistema SaaS y no en el servicio de Evolution, Instance es el negocio al que se da servicio. Un cliente puede tener varias instancias, por ejemplo una barberia, un almacen, una farmacia, etc. Todos negocios asociados a un solo cliente y separados por instancias. Channel en cambio es el tipo de canal automatizado dentro de estas instancias. Para esta SaaS solo whatsapp y instagram en principio.
- Para el servicio Evolution, en cambio, Instance es el canal.

# 4. Relaciones de la DB

User</br>
└── Business</br>
----└── Channel</br>
--------├── type = WHATSAPP</br>
--------│----└── WhatsAppInstance</br>
--------│---------├── name</br>
--------│---------├── accessToken</br>
--------│---------└── status</br>
--------│</br>
--------└── type = INSTAGRAM</br>
-------------└── InstagramInstance</br>
------------------├── instagramAccountId</br>
------------------├── pageIdv</br>
------------------└── accessToken</br>

TODO: Pensar en como suministrar de la mejor manera una relacion de tiempo. El bot debe poder conocer el dia actual y hora para establecer respuestas a preguntas como ¿Tiene turno para mañana?

TODO: Agregar opcion de excepciones ademas de FromMe, para desactivar el bot a numeros especificados por el ususario. Podria ser que un usuario use su numero personal para atender clientes.
