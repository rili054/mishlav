# מבנה Wards - תרשים ויזואלי

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT REQUEST                         │
│                   /api/wards/* endpoints                    │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    ROUTES LAYER                             │
│  /routes/wards/index.js (מנתב ראשי)                        │
│  ├─ wardsBase.routes.js          /base                      │
│  ├─ wardsLiving.routes.js        /living                    │
│  ├─ wardsOrdain.routes.js        /ordain                    │
│  ├─ wardsBank.routes.js          /bank                      │
│  ├─ wardsNationalSecurity.routes /national-security         │
│  ├─ controllerWards.routes.js    /controller-wards          │
│  └─ documents.routes.js          /documents-upload          │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  CONTROLLERS LAYER                          │
│  /controllers/wards/index.js (מרכזי)                       │
│  ├─ wardsBase.controller.js                                 │
│  ├─ wardsLiving.controller.js                               │
│  ├─ wardsOrdain.controller.js                               │
│  ├─ wardsBank.controller.js                                 │
│  ├─ wardsNationalSecurity.controller.js                     │
│  ├─ controllerWards.controller.js                           │
│  └─ documents.controller.js                                 │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   SERVICES LAYER                            │
│  /services/wards/index.js (משלב הכל)                       │
│  ├─ wardsBase.service.js        → wards_base               │
│  ├─ wardsLiving.service.js      → wards_living             │
│  ├─ wardsOrdain.service.js      → wards_ordain             │
│  ├─ wardsBank.service.js        → wards_bank_acount        │
│  ├─ wardsNationalSecurity.service → wards_national_security│
│  ├─ controllerWards.service.js → controller_wards          │
│  └─ documents.service.js        → documents                │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                           │
│  MySQL Tables (7 טבלאות):                                  │
│  ├─ wards_base                                              │
│  ├─ wards_living                                            │
│  ├─ wards_ordain                                            │
│  ├─ wards_bank_acount                                       │
│  ├─ wards_national_security                                 │
│  ├─ controller_wards                                        │
│  └─ documents                                               │
└─────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════

                    דוגמאות לשימוש

┌───────────────────────────────────────────────────────────┐
│ 1. קבלת כל המידע על אשל"א (7 טבלאות)                    │
│    GET /api/wards/:id                                     │
│    → controllers/wards/index.js                           │
│    → services/wards/index.js (משלב הכל)                  │
└───────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────┐
│ 2. קבלת רק מידע מגורים                                   │
│    GET /api/wards/living/:id                              │
│    → controllers/wards/wardsLiving.controller.js          │
│    → services/wards/wardsLiving.service.js                │
│    → wards_living (table)                                 │
└───────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────┐
│ 3. עדכון רק פרטי בנק                                     │
│    PUT /api/wards/bank/:id                                │
│    → controllers/wards/wardsBank.controller.js            │
│    → services/wards/wardsBank.service.js                  │
│    → wards_bank_acount (table)                            │
└───────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────┐
│ 4. הקצאת בקר לאשל"א                                      │
│    POST /api/wards/controller-wards/assign                │
│    → controllers/wards/controllerWards.controller.js      │
│    → services/wards/controllerWards.service.js            │
│    → controller_wards (table)                             │
└───────────────────────────────────────────────────────────┘
```
