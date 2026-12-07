const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const compose = read('docker-compose.prod.yml');
const cfg = read('librechat.alazab.yaml');
const env = read('.env.alazab.example');
const service = name => {
  const m = compose.match(new RegExp('^  '+name+':\\n([\\s\\S]*?)(?=^  [a-z][a-z_-]*:|^networks:|(?![\\s\\S]))','m'));
  assert.ok(m, name); return m[1];
};
test('production environment has unique keys and no floating default image tags',()=>{
 const keys = [...env.matchAll(/^([A-Z_][A-Z0-9_]*)=/gm)].map(m=>m[1]);
 assert.equal(new Set(keys).size,keys.length);
 assert.doesNotMatch(compose,/IMAGE_TAG:-latest/);
 assert.match(compose,/ADMIN_PANEL_IMAGE_TAG:\?/);
 assert.match(compose,/RAG_IMAGE_TAG:\?/);
});
test('approval baseline is conservative',()=>{
 assert.match(cfg,/toolApproval:\s*\n\s*enabled: true\s*\n\s*mode: default/);
 assert.match(cfg,/agentModes: false/);
 assert.match(cfg,/allowAlways: false/);
 assert.match(cfg,/ask:\s*\n\s*- 'mcp:\*:\*'/);
});
test('MCP domains and knowledge OAuth contract',()=>{
 assert.match(cfg,/mcpSettings:\s*\n\s*allowedDomains:\s*\n\s*- 'https:\/\/mcp.alazab.com'\s*\n\s*- 'https:\/\/api.alazab.com'/);
 assert.match(cfg,/mcpServers:\s*\n\s*use: true\s*\n\s*create: false\s*\n\s*share: false/);
 assert.match(cfg,/token_exchange_method: basic_auth_header/);
 assert.match(env,/^KNOWLEDGE_MCP_CLIENT_SECRET=$/m);
});
test('RAG environment isolated and app Mongo identity restricted',()=>{
 assert.doesNotMatch(service('rag_api'),/env_file:/);
 assert.match(service('api'),/MONGO_URI: mongodb:\/\/\$\{MONGO_APP_USER/);
 assert.match(service('api'),/MONGO_PASSWORD: ""/);
 assert.match(service('mongodb'),/mongo-app-init.js/);
});
test('health checks and host ports',()=>{
 for(const name of ['meilisearch','rag_api']) assert.match(service(name),/healthcheck:/);
 assert.match(service('api'),/127\.0\.0\.1:/);
 assert.match(service('nginx'),/profiles: \[standalone-proxy\]/);
 assert.match(compose,/subnet: \$\{LIBRECHAT_SUBNET/);
});
