// P1 - Raw Node server. No express. No packages.
// 3 routes: GET /users , GET /users/:id , POST /users

const http = require("http");

let users = [
  { id: 1, name: "Ankush" },
  { id: 2, name: "Riya" },
];

const server = http.createServer((req, res) => {
  // GET /users  -> list
  if (req.method === "GET" && req.url === "/users") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
    return;
  }

  // GET /users/1  -> one user. have to cut the url by hand
  if (req.method === "GET" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const user = users.find((u) => u.id === id);

    if (!user) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "user not found" }));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
    return;
  }

  // POST /users -> body comes in pieces (stream), collect it first
  if (req.method === "POST" && req.url === "/users") {
    let body = "";

    req.on("data", (chunk) => {
      body = body + chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body);
      const user = { id: users.length + 1, name: data.name };
      users.push(user);

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(user));
    });
    return;
  }

  // nothing matched
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "route not found" }));
});

server.listen(3000, () => {
  console.log("P1 raw server on http://localhost:3000");
});
