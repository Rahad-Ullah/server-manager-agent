import { model } from "./src/model.js";

// ------------ invoke vs stream --------------

const question = "What is a VPS? Explain it in one paragraph.";

console.log("invoke:");
const reply = await model.invoke(question);
console.log(reply.text);

console.log("stream:");
const stream = await model.stream(question);
for await (const chunk of stream) {
  process.stdout.write(chunk.text);
}
