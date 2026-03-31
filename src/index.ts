import { createServer } from "./server.ts";

const app = await createServer()

await app.listen({ port: 3000, host: '0.0.0.0'})
console.log('server running at 3000')


// curl localhost:3000/chat --data '{"question": "uppercase this"}' -H "Content-type: application/json"
// curl localhost:3000/chat --data '{"question": "oditrevnI draB :egassem siht esrever"}' -H "Content-type: application/json"