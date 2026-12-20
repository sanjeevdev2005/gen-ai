/*import { cert, initializeApp } from "firebase-admin";
import serviceAccount from "../serviceAccountKey.json"  with {type:"json"};

export const app=initializeApp({
  credential: cert(serviceAccount)
});*/

import { readFileSync } from "node:fs";
import { cert, initializeApp } from "firebase-admin";

const serviceAccount = JSON.parse(
  readFileSync("/etc/secrets/serviceAccountKey.json", "utf8")
);

export const app = initializeApp({
  credential: cert(serviceAccount),
});