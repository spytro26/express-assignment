// Proof that helmet is nothing magic - it is just (req, res, next)
// source: https://github.com/helmetjs/helmet/blob/main/index.ts
// also readable locally: node_modules/helmet/index.cjs
//
// the real helmet code for one header looks like this:
//
//   function xContentTypeOptions() {
//     return function xContentTypeOptionsMiddleware(_req, res, next) {
//       res.setHeader("X-Content-Type-Options", "nosniff")
//       next()
//     }
//   }
//
// helmet() just runs a list of these small ones in a row. thats all it is.
// mine below does the same thing:

function myHelmet() {
  return function (req, res, next) {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    next();
  };
}

module.exports = myHelmet;
