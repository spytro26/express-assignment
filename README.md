# Express Practice - P1 to P6

Each folder adds one concept to the one before it. All of them run on port 3000,
so run only one at a time.

Install once (already done):

```
npm install
```

Run:

```
npm run p1     # raw node
npm run p2     # same api in express
npm run p3     # full crud
npm run p4     # middleware
npm run p5     # error handling
npm run p6     # capstone
```

---

## P1 - raw node server (61 lines)

`p1-raw-server/raw-server.js`

No packages. One big if/else on `req.method` and `req.url`. The POST body comes
in pieces so it has to be collected with `req.on("data")` then `req.on("end")`.

```
curl localhost:3000/users
curl localhost:3000/users/1
curl -X POST localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Neha"}'
```

## P2 - same api in express (32 lines)

`p2-express/index.js`

Same 3 routes, half the code. `express.json()` replaces all the stream reading.
`req.params.id` replaces splitting the url by hand. `res.json()` replaces
`writeHead` + `JSON.stringify`.

**61 lines -> 32 lines.**

## P3 - full crud

`p3-crud/index.js` + `p3-crud/routes/user.routes.js`

Routes moved into a `Router` and mounted with `app.use("/users", userRoutes)`, so
paths inside the router are `/` and `/:id`.

Status codes:

| action | code |
| --- | --- |
| list / get one / update | 200 |
| create | 201 |
| delete | 204 (no body) |
| not found | 404 |

```
curl -X PUT localhost:3000/users/1 -H "Content-Type: application/json" -d '{"name":"Ankush Kumar"}'
curl -i -X DELETE localhost:3000/users/2
```

## P4 - middleware

`p4-middleware/middleware/{request-id,auth,validate}.js`

Three placements:

1. **global** - `app.use(requestId)` runs on every request, puts `req.id` on the
   request and sends back an `X-Request-Id` header
2. **route level** - `auth` only on PUT and DELETE (the destructive ones)
3. **before the handler** - `validate` on POST and PUT

Order matters: `router.put("/:id", auth, validate, handler)` checks the token
first, then the body.

```
curl -i localhost:3000/users                      # see X-Request-Id
curl -X DELETE localhost:3000/users/1             # 401
curl -X DELETE localhost:3000/users/1 -H "Authorization: secret123"   # 204
curl -X POST localhost:3000/users -H "Content-Type: application/json" -d '{"name":""}'  # 400
```

## P5 - centralized error handling

`p5-error-handling/handler/error.handler.js`

No try/catch anywhere. No `res.status(4xx)` inside routes anymore.

- `AppError` = normal Error but carries a `statusCode`
- route handlers **throw** it (express 5 catches the throw for you)
- middleware uses **`next(err)`** instead, because next is what it has
- `notFound` runs when no route matched and pushes a 404 into the same handler
- `errorHandler` has **4 params** - thats how express knows it is the error one,
  and it must be registered last

Every failure comes out the same shape:

```
{"success":false,"message":"user not found"}
```

## P6 - capstone

`p6-capstone/`

Filtering + pagination on the list route:

```
curl "localhost:3000/users?active=true&page=1&limit=3"
```

```json
{ "data": [...], "page": 1, "limit": 3, "total": 12 }
```

`total` is counted **after** the filter but **before** the slice, otherwise the
page count is wrong. Query values are always strings so `active === "true"` and
`Number(page)`.

Plus `helmet()` (safe response headers) and `cors()` (lets other origins call
the api).

### the helmet thing

`p6-capstone/my-helmet.js`. Opened the source
(https://github.com/helmetjs/helmet/blob/main/index.ts, also sitting in
`node_modules/helmet/index.cjs`) and it really is just this:

```js
function xContentTypeOptions() {
  return function xContentTypeOptionsMiddleware(_req, res, next) {
    res.setHeader("X-Content-Type-Options", "nosniff")
    next()
  }
}
```

`helmet()` runs a list of those small ones in a row. Same `(req, res, next)`
signature as the auth middleware written in P4. Nothing special about it.
