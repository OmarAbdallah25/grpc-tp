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

const client = new helloProto.Greeter(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

// ─── Appel SayHello ──────────────────────────────────────────────────────────
console.log('📡 Envoi de la requête SayHello...');

client.sayHello({ name: 'Ali', age: 22 }, (err, response) => {
  if (err) {
    console.error('❌ Erreur SayHello :', err);
    return;
  }
  console.log('✅ Réponse SayHello     :', response.message);
  console.log('🕐 Timestamp           :', response.timestamp);
});

// ─── Appel SayHelloToMany ────────────────────────────────────────────────────
console.log('📡 Envoi de la requête SayHelloToMany...');

client.sayHelloToMany({ name: 'Ali' }, (err, response) => {
  if (err) {
    console.error('❌ Erreur SayHelloToMany :', err);
    return;
  }
  console.log('✅ Réponse SayHelloToMany :', response.message);
  console.log('🕐 Timestamp              :', response.timestamp);
});