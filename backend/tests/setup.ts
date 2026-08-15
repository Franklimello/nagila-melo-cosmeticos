// Runs before each test file's own imports, so config/env.ts always finds a value
// even for files that don't need a real MongoDB connection (unit/integration).
// tests/e2e overrides MONGODB_URI with a real mongodb-memory-server URI before
// dynamically importing app/database modules, so this default never reaches it.
process.env.MONGODB_URI ??= "mongodb://127.0.0.1:27017/ecommerce_test";
process.env.NODE_ENV = "test";
