import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { parseHTML } from 'linkedom'
import { siteContact } from '../src/content/site-config.js'
import { membership } from '../src/content/membership.js'

function visit(host, analytics) {
  const location = new URL('https://' + host + '/')
  const { document, window } = parseHTML(
    '<html><head></head><body><main id="root"></main><footer></footer></body></html>',
  )
  document.currentScript = { src: location.origin + '/privacy.js' }
  document.cookie = ''
  const localStorage = {
    getItem: () => JSON.stringify({ version: 1, savedAt: Date.now(), analytics, external: false }),
    setItem() {},
  }
  location.reload = () => {}
  runInNewContext(readFileSync('public/privacy.js', 'utf8'), {
    window,
    document,
    location,
    localStorage,
    URL,
    MutationObserver: window.MutationObserver,
    setTimeout,
    clearTimeout,
  })
  function click(href, parent = 'main') {
    const a = document.createElement('a')
    a.href = href
    a.innerHTML = '<span>Teste</span>'
    document.querySelector(parent).append(a)
    a.firstChild.click()
  }
  function navigate(path) {
    location.href = new URL(path, location.href).href
    window.dispatchEvent(new window.Event('popstate'))
  }
  const events = () => Array.from(window.dataLayer || []).filter((entry) => entry[0] === 'event')
  return { document, events, click, navigate }
}

test('Prévia, ambiente local e recusa não carregam GA4', () => {
  for (const host of ['th3unforg1ven.github.io', 'localhost', 'helenica.com.br']) {
    const { document, click, events } = visit(host, host !== 'helenica.com.br')
    click(siteContact.whatsapp)
    assert.equal(document.querySelector('script'), null)
    assert.equal(events().length, 0)
  }
})

test('Uma visualização por rota, sem parâmetros e sem recontar âncoras', () => {
  const { navigate, events } = visit('www.helenica.com.br', true)
  navigate('/cursos')
  navigate('/cursos/?tema=teste#topo')
  navigate('/')
  assert.deepEqual(
    events().map((e) => e[2].page_location),
    ['/', '/cursos', '/'].map((p) => 'https://www.helenica.com.br' + p),
  )
})

test('Cliques não enviam telefone, mensagem ou URL de destino e param após revogação', () => {
  const { document, navigate, events, click } = visit('helenica.com.br', true)
  navigate('/cursos/grego-moderno')
  click(siteContact.whatsapp)
  click(siteContact.whatsapp, 'footer')
  navigate('/participe')
  click(membership.contact.whatsapp)
  click(membership.form)
  click(siteContact.instagram)
  click(siteContact.facebook)
  click(siteContact.directions)
  click(siteContact.phoneHref)
  click(siteContact.emailHref)
  document.querySelector('[data-action=reject]').click()
  click(siteContact.whatsapp)
  const actions = events().filter((e) => e[1] !== 'page_view')
  assert.deepEqual(
    actions.map((e) => e[1]),
    [
      'clique_whatsapp',
      'interesse_curso',
      'clique_whatsapp',
      'clique_whatsapp',
      'interesse_associacao',
      'download_ficha',
      'clique_rede_social',
      'clique_rede_social',
      'como_chegar',
      'clique_telefone',
      'clique_email',
    ],
  )
  assert.equal(actions[1][2].curso, 'grego-moderno')
  assert.equal(actions[6][2].rede, 'instagram')
  assert.doesNotMatch(JSON.stringify(actions), /wa\.me|wa\.link|\d{8}|text=|destination=/)
})
