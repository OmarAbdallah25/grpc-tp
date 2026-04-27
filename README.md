# TP7 — Introduction à gRPC

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![gRPC](https://img.shields.io/badge/gRPC-244c5a?style=for-the-badge&logo=grpc&logoColor=white)
![Protobuf](https://img.shields.io/badge/Protobuf-4285F4?style=for-the-badge&logo=google&logoColor=white)

> Implémentation d'un service **gRPC** avec Node.js utilisant **Protocol Buffers**
> pour la communication structurée entre un serveur et un client.

---

## 🎯 Objectifs

- Mettre en place un service gRPC capable de recevoir des requêtes et renvoyer des réponses structurées
- Définir un contrat d'interface via un fichier `.proto` (Protocol Buffers)
- Implémenter un serveur gRPC et un client gRPC en Node.js
- Tester le service avec Postman (requête gRPC)

---

## 🛠️ Tech Stack

| Catégorie     | Technologies                  |
|---------------|-------------------------------|
| Runtime       | Node.js                       |
| Framework RPC | gRPC (`@grpc/grpc-js`)        |
| Sérialisation | Protocol Buffers (Protobuf)   |
| Chargement    | `@grpc/proto-loader`          |
| Test          | Postman, client.js            |

---

## 📁 Structure du projet

```
grpc-tp/
│
├── hello.proto       ← Définition du service gRPC (Protobuf)
├── server.js         ← Serveur gRPC (écoute sur port 50051)
├── client.js         ← Client gRPC de test
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/TonUsername/grpc-tp.git
cd grpc-tp
```

### 2. Installer les dépendances

```bash
npm install
```

---

## ▶️ Démarrage

### 1. Démarrer le serveur (Terminal 1)

```bash
node server.js
```

Résultat attendu :
```
✅ Serveur gRPC démarré sur 0.0.0.0:50051
```

### 2. Démarrer le client (Terminal 2)

```bash
node client.js
```

Résultat attendu :
```
📡 Envoi de la requête SayHello...
📡 Envoi de la requête SayHelloToMany...
✅ Réponse SayHello      : Bonjour, Ali ! Tu as 22 ans.
🕐 Timestamp            : 2025-xx-xxTxx:xx:xx.xxxZ
✅ Réponse SayHelloToMany : Bonjour à tous depuis Ali ! Bienvenue dans gRPC.
🕐 Timestamp              : 2025-xx-xxTxx:xx:xx.xxxZ
```

---

## 📐 Schéma Protobuf

```proto
syntax = "proto3";

package hello;

service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply) {}
  rpc SayHelloToMany (HelloRequest) returns (HelloReply) {}
}

message HelloRequest {
  string name = 1;
  int32 age  = 2;
}

message HelloReply {
  string message   = 1;
  string timestamp = 2;
}
```

---

## 🧪 Test avec Postman

1. Ouvre **Postman** → **New** → **gRPC Request**
2. URL : `localhost:50051`
3. Importe le fichier `hello.proto`
4. Sélectionne **Greeter** → **SayHello**
5. Envoie le message :

```json
{
  "name": "TestUser",
  "age": 25
}
```

6. Clique **Invoke** ✅

---

## 📊 Architecture

```
┌─────────────────┐         Protobuf / HTTP2        ┌─────────────────┐
│                 │  ──── SayHello(name, age) ────►  │                 │
│   client.js     │                                  │   server.js     │
│   (Client gRPC) │  ◄─── { message, timestamp } ── │   (Port 50051)  │
│                 │                                  │                 │
└─────────────────┘                                  └─────────────────┘
```

---

## 👨‍💻 Auteur

| Champ          | Info                    |
|----------------|-------------------------|
| **Étudiant**   | Abdallah Omar           |
| **Classe**     | 4Info                   |
| **Matière**    | SoA et Microservices    |
| **Enseignant** | Dr. Salah Gontara       |
| **Année**      | 2025/2026               |

---

## 📄 Licence

Projet réalisé dans le cadre universitaire — usage éducatif uniquement.
