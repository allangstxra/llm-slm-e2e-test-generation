// Runs a list of spec files with Cypress and writes per-spec results as JSON.
// Usage: node executar.js <out.json> <spec1.cy.js> [spec2.cy.js ...]
// Specs are copied to cypress/e2e/_exec/ so they run inside this Cypress project.
const fs = require('fs')
const path = require('path')
const cypress = require('cypress')

// Set when this script is launched from VS Code / Electron; it breaks the Cypress binary.
delete process.env.ELECTRON_RUN_AS_NODE

const [saida, ...specs] = process.argv.slice(2)
const destino = path.join(__dirname, 'cypress', 'e2e', '_exec')
fs.rmSync(destino, { recursive: true, force: true })
fs.mkdirSync(destino, { recursive: true })

const origem = {}
for (const s of specs) {
  const alvo = path.join(destino, path.basename(s))
  fs.copyFileSync(s, alvo)
  origem[path.basename(s)] = s
}

cypress.run({ project: __dirname, spec: path.join(destino, '*.cy.js'), quiet: true })
  .then((r) => {
    const resultados = {}
    if (r.status === 'failed') {
      resultados.__erro__ = r.message
    } else {
      for (const run of r.runs) {
        const nome = path.basename(run.spec.relative)
        const falho = run.tests.find((t) => t.displayError)
        const erro = run.error || (falho ? `${falho.title.slice(-1)[0]}: ${falho.displayError}` : '')
        resultados[origem[nome] || nome] = {
          testes: run.stats.tests,
          passou: run.stats.passes,
          falhou: run.stats.failures + (run.error ? 1 : 0),
          erro: erro.split('\n')[0].slice(0, 300),
        }
      }
    }
    fs.writeFileSync(saida, JSON.stringify(resultados, null, 2))
  })
  .catch((e) => {
    fs.writeFileSync(saida, JSON.stringify({ __erro__: String(e) }))
    process.exit(1)
  })
