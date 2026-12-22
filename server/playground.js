import { model } from "./src/model.js";

const reply = await model.invoke(
  "What is a VPS? Answer in one short sentence.",
);

console.log(reply.text);
