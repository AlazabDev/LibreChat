// Runs automatically only on a fresh MongoDB data directory.
// Existing installations: run explicitly as root using mongosh with this file.
const username = process.env.MONGO_APP_USER;
const password = process.env.MONGO_APP_PASSWORD;
if (!username || !password || !/^[A-Za-z0-9_-]+$/.test(username) || !/^[A-Za-z0-9]+$/.test(password)) {
  throw new Error('MONGO_APP_USER and alphanumeric MONGO_APP_PASSWORD are required');
}
if (username === process.env.MONGO_INITDB_ROOT_USERNAME) throw new Error('Application user must differ from root');
const app = db.getSiblingDB('LibreChat');
if (!app.getUser(username)) {
  app.createUser({user: username, pwd: password, roles: [{role: 'readWrite', db: 'LibreChat'}]});
} else {
  const roles = app.getUser(username).roles;
  if (roles.length !== 1 || roles[0].role !== 'readWrite' || roles[0].db !== 'LibreChat') throw new Error('Existing application user has unexpected roles; manual review required');
}
