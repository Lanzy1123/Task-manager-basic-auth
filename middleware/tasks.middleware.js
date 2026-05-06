const rateLimit = require('express-rate-limit');

const mongoSanitize=(req, res, next)=> {
  const seen = new WeakSet();

  function sanitizeObject(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (seen.has(obj)) return obj;            // stop circular refs
    seen.add(obj);

    for (const key in obj) {
      if (!Object.hasOwn(obj, key)) continue;

      // Strip forbidden MongoDB characters
      const safeKey = key.replace(/[$.]/g, '');
      const value = obj[key];

      // Recurse into nested objects/arrays (ignoring functions)
      if (typeof value === 'object' && value !== null) {
        sanitizeObject(value);
      }

      // Replace key if it was sanitized
      if (safeKey !== key) {
        obj[safeKey] = value;
        delete obj[key];
      }
    }
    return obj;
  }

  // Sanitize body safely
  if (req.body) {
    sanitizeObject(req.body);
  }

  // Sanitize query in place – no reassignment
  if (req.query) {
    sanitizeObject(req.query);
  }

  // Sanitize route params
  if (req.params) {
    sanitizeObject(req.params);
  }

  next();
};

const postlimiter = rateLimit({
    windowMs:15*60*1000, //15 miniutes
    max:100,
    message : "Too many Post requests,pls try again later"
});

const limiter = rateLimit({
    windowMs: 15*60*1000,
    max:200,
    message : "Too many Get requests, trh again later"
})
module.exports = {
    mongoSanitize,limiter
}
