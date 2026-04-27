'use strict';

const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

// ─── Méthode SayHello ────────────────────────────────────────────────────────
function sayHello(call, callback) {
  const rawName = call.request?.name ?? '';
  const name = String(rawName).trim() || 'inconnu';
  const age = call.request?.age ?? 0;

  const timestamp = new Date().toISOString();

  const replyMessage = age > 0
    ? `Bonjour, ${name} ! Tu as ${age} ans.`
    : `Bonjour, ${name} !`;

  console.log(`[SayHello] Requête reçue → name: ${name}, age: ${age}`);

  callback(null, {
    message: replyMessage,
    timestamp: timestamp
  });
}

// ─── Méthode SayHelloToMany ──────────────────────────────────────────────────
function sayHelloToMany(call, callback) {
  const rawName = call.request?.name ?? '';
  const name = String(rawName).trim() || 'inconnu';
  const timestamp = new Date().toISOString();

  console.log(`[SayHelloToMany] Requête reçue → name: ${name}`);

  callback(null, {
    message: `Bonjour à tous depuis ${name} ! Bienvenue dans gRPC.`,
    timestamp: timestamp
  });
}

// ─── Démarrage du serveur ────────────────────────────────────────────────────
function main() {
  const server = new grpc.Server();

  server.addService(helloProto.Greeter.service, {
    sayHello,
    sayHelloToMany
  });

  server.bindAsync(
    '0.0.0.0:50051',
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {
      if (err) {
        console.error('Erreur de démarrage du serveur gRPC :', err);
        return;
      }
      console.log(`✅ Serveur gRPC démarré sur 0.0.0.0:${port}`);
    }
  );
}

main();