import GalleryImage from '../components/GalleryImage.jsx'
import { institutionSlugs, institutionNavSlugs, institutionLabels } from '../content/navigation.js'
import { Link, Navigate, useParams } from 'react-router-dom'

import { Breadcrumbs, ContentHero } from '../components/ContentLayout.jsx'
import { LegacyHtml, PageNavigation } from '../components/ArchiveLayout.jsx'
import { stripHtml } from '../legacy-content.js'
import { pageBySlug } from '../content/site-data.js'
import NotFound from './NotFound.jsx'
import ResponsiveImage from '../ResponsiveImage.jsx'
import { memoryPhotos } from '../content/memory-photos.js'
import InstitutionHistory from '../components/InstitutionHistory.jsx'
import { institutionPrinciples } from '../content/institution-principles.js'
import GreeceRelationship from '../components/GreeceRelationship.jsx'
import { greeceRelationship } from '../content/greece-relationship.js'
import { councillors, executiveBoard, fiscalCouncil } from '../content/governance.js'

const institutionVisuals = {
  'sobre-a-chsp': [
    '/images/contato-sede-original.webp',
    'Sede da Coletividade Helênica de São Paulo',
  ],
  'nossa-historia': [
    memoryPhotos.ourHistory.src,
    memoryPhotos.ourHistory.alt,
    memoryPhotos.ourHistory.position,
  ],
  'missao-visao-valores': [
    '/images/grupos-danca/pedilea-grupo.webp',
    'Integrantes e instrutores da Pedilea',
  ],
  'conselho-deliberativo-e-diretoria-executiva': [
    '/images/contato-sede-original.webp',
    'Sede da Coletividade',
  ],
  'lista-de-conselheiros': [
    memoryPhotos.councillors.src,
    memoryPhotos.councillors.alt,
    memoryPhotos.councillors.position,
  ],
  'um-pouco-mais-sobre-a-grecia': ['/images/archive/e3282cda77-grecia.webp', 'Paisagem da Grécia'],
}
const institutionDescriptions = {
  'sobre-a-chsp': 'A casa da comunidade helênica: conheça nossa origem e atuação em São Paulo.',
  'nossa-historia': 'Da primeira diretoria às gerações que mantêm a cultura viva.',
  'missao-visao-valores': 'Os princípios que orientam a vida e o trabalho da nossa comunidade.',
  'conselho-deliberativo-e-diretoria-executiva':
    'Conheça a estrutura administrativa e os registros publicados pela instituição.',
  'lista-de-conselheiros':
    'Pessoas que participaram da construção e da continuidade da Coletividade.',
  'um-pouco-mais-sobre-a-grecia':
    'A cultura grega e os vínculos que cultivamos em São Paulo, entre língua, tradições e memória.',
}
function InstitutionChapters({ html, omitImage }) {
  const chapters = html
    .split(/(?=<h2(?:\s|>))/i)
    .filter((part) => stripHtml(part).trim() || /<img/i.test(part))
  return (
    <div className="institution-chapters">
      {chapters.map((chapter, index) => (
        <section className="institution-chapter" key={index}>
          <LegacyHtml html={chapter} omitImage={omitImage} />
        </section>
      ))}
    </div>
  )
}

function InstitutionPrinciples() {
  return (
    <div className="institution-chapters">
      {institutionPrinciples.map(({ id, title, paragraphs }) => (
        <section className="institution-chapter" key={id} aria-labelledby={id}>
          <div className="wp-content">
            <h2 id={id}>{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
function InstitutionExplore() {
  return (
    <section className="institution-explore">
      <div>
        <p className="content-kicker">A cultura continua</p>
        <h2>Conheça a comunidade em movimento.</h2>
      </div>
      <div>
        <p>
          Encontre cursos, grupos de dança, encontros culturais e as histórias que compartilhamos.
        </p>
        <Link className="button" to="/cursos">
          Cursos e atividades
        </Link>
        <Link className="text-link" to="/agenda">
          Agenda e eventos
        </Link>
      </div>
    </section>
  )
}

export function InstitutionIndex() {
  return (
    <main className="content-page content-page--themed content-page--coletividade">
      <Breadcrumbs items={[{ label: 'A Coletividade' }]} />
      <ContentHero
        eyebrow="A Coletividade"
        title="Uma história grega em São Paulo"
        introduction="Conheça a origem, a missão, as pessoas e os valores que sustentam a Coletividade Helênica de São Paulo."
        visual={
          <figure className="institution-mosaic">
            <GalleryImage
              src={memoryPhotos.institution.src}
              alt={memoryPhotos.institution.alt}
              style={{ objectPosition: memoryPhotos.institution.position }}
            />
            <GalleryImage
              src="/images/grupos-danca/neolea-danca.webp"
              alt="Apresentação da Neolea Asteri"
            />
            <GalleryImage
              src="/images/grupos-danca/pedilea-grupo.webp"
              alt="Integrantes e instrutores da Pedilea"
            />
          </figure>
        }
        motifTheme="coletividade"
      >
        <Link className="button content-hero__action" to="/participe">
          Saiba como se associar
        </Link>
      </ContentHero>
      <section className="institution-summary institution-summary--intro">
        <p className="content-kicker">Quem somos</p>
        <div>
          <h2>A casa da comunidade helênica em São Paulo.</h2>
          <div>
            <p>
              Desde 1937, a Coletividade Helênica de São Paulo reúne gregos, descendentes,
              filo-helenos e todas as pessoas interessadas na preservação e na promoção da cultura
              grega.
            </p>
            <p>
              Na sede da Rua Bresser, no Brás, língua, dança, música, fé, gastronomia e memória
              fazem parte da vida da comunidade. Cursos, grupos de dança, encontros e celebrações
              aproximam gerações e mantêm essa cultura viva.
            </p>
            <Link className="text-link" to="/cursos">
              Conheça nossos cursos e atividades
            </Link>
          </div>
        </div>
      </section>
      <section className="institution-directory" aria-label="Conheça a Coletividade">
        <div className="collection-heading">
          <h2>Nossa casa, nossas histórias</h2>
          <span>Explore a Coletividade</span>
        </div>
        <div className="directory-grid">
          {institutionNavSlugs.map((slug) => (
            <Link
              className="directory-card institution-card"
              to={`/coletividade/${slug}`}
              key={slug}
            >
              <ResponsiveImage
                src={institutionVisuals[slug][0]}
                alt={institutionVisuals[slug][1]}
                loading="lazy"
                style={{ objectPosition: institutionVisuals[slug][2] }}
              />
              <div>
                <span className="content-kicker">A Coletividade</span>
                <h2>{institutionLabels[slug]}</h2>
                <p>{institutionDescriptions[slug]}</p>
                <b>Conhecer</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function InstitutionSectionPage({ title, introduction, image, html, children }) {
  const { slug } = useParams()
  const [sectionImage, sectionAlt, sectionPosition] =
    institutionVisuals[slug] || institutionVisuals['sobre-a-chsp']
  return (
    <main className="content-page content-page--themed content-page--coletividade institution-detail">
      <Breadcrumbs items={[{ label: 'A Coletividade', to: '/coletividade' }, { label: title }]} />
      <ContentHero
        eyebrow="A Coletividade Helênica de São Paulo"
        title={title}
        introduction={introduction}
        image={image || sectionImage}
        imageAlt={sectionAlt}
        imagePosition={sectionPosition}
        motifTheme="coletividade"
      />
      <div className="content-layout">
        <article>
          {children}
          {html && <InstitutionChapters html={html} omitImage={image || sectionImage} />}
        </article>
        <PageNavigation
          slugs={institutionNavSlugs}
          basePath="/coletividade"
          labels={institutionLabels}
        />
      </div>
      <InstitutionExplore />
    </main>
  )
}

function GovernanceSection({ id, title, children }) {
  return (
    <section className="institution-chapter" aria-labelledby={id}>
      <div className="wp-content">
        <h2 id={id}>{title}</h2>
        <ul>{children}</ul>
      </div>
    </section>
  )
}

function GovernanceLinks({ includeHistory = false }) {
  const history = [
    ['Conselheiros eleitos de 2020 a 2024', '#conselheiros-2020-2024'],
    ['Conselheiros eleitos de 2022 a 2026', '#conselheiros-2022-2026'],
    ['Ex-presidentes da Diretoria Executiva', '#ex-presidentes-diretoria'],
    ['Ex-presidentes do Conselho Deliberativo', '#ex-presidentes-conselho'],
  ]
  return (
    <>
      <nav className="governance-links" aria-label="Conselheiros em exercício">
        <p className="content-kicker">Conselheiros em exercício</p>
        {councillors.map(({ id, title }) => (
          <Link key={id} to={`/coletividade/lista-de-conselheiros#${id}`}>
            {title}
          </Link>
        ))}
      </nav>
      {includeHistory && (
        <nav className="governance-links" aria-label="Arquivo histórico">
          <p className="content-kicker">Mandatos anteriores e ex-presidentes</p>
          {history.map(([label, hash]) => (
            <Link key={hash} to={`/coletividade/lista-de-conselheiros${hash}`}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}

export function InstitutionPage() {
  const { slug } = useParams()
  if (!institutionSlugs.includes(slug)) return <NotFound />
  if (slug === 'sobre-a-chsp') return <Navigate replace to="/coletividade" />
  if (slug === 'conselheiros') return <Navigate replace to="/coletividade/lista-de-conselheiros" />
  if (slug === 'nossa-historia')
    return (
      <InstitutionSectionPage
        title="Nossa história"
        introduction="Da fundação em 1937 ao trabalho educacional e cultural que atravessa gerações em São Paulo."
      >
        <InstitutionHistory />
      </InstitutionSectionPage>
    )
  if (slug === 'missao-visao-valores')
    return (
      <InstitutionSectionPage
        title="Missão, visão e valores"
        introduction="Os princípios que orientam a atuação cívica, religiosa, filantrópica, beneficente, cultural e recreativa da Coletividade."
      >
        <InstitutionPrinciples />
      </InstitutionSectionPage>
    )
  if (slug === 'conselho-deliberativo-e-diretoria-executiva')
    return (
      <InstitutionSectionPage
        title="Diretoria e conselhos"
        introduction="Conheça a Diretoria Executiva e o Conselho Fiscal do biênio 2026 a 2028, em exercício desde dezembro de 2026."
      >
        <GovernanceSection id="diretoria-executiva" title="Diretoria Executiva">
          {executiveBoard.map(([role, name]) => (
            <li key={role}>
              <strong>{role}</strong> · {name}
            </li>
          ))}
        </GovernanceSection>
        <GovernanceSection id="conselho-fiscal" title="Conselho Fiscal">
          {fiscalCouncil.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </GovernanceSection>
        <GovernanceLinks />
      </InstitutionSectionPage>
    )
  if (slug === 'conselheiros' || slug === 'lista-de-conselheiros') {
    const page = pageBySlug['lista-de-conselheiros']
    // Apply the confirmed corrections to the public list while retaining the imported record.
    const html = page.content
      .replace(/<h2>Conselheiros Vitalícios[\s\S]*?(?=<h2>Ex)/i, '')
      .replace('Thomas Sarantopoulos (1979', 'Thomas Sarantakos (1979')
      .replace(
        /(Stayros Kyriopoulos \(2021 – 2022\)\s*<\/li>)/,
        '$1\n<li>Caterina Teodoro Daris (2023 – 2024)</li>\n<li>Caterina Teodoro Daris (2025 – 2026)</li>',
      )
      .replace(
        /(Christos Kritselis \(2019 – 2020\)\s*<\/li>)/,
        '$1\n<li>Christos Andreas Kritselis (2021 – 2022)</li>\n<li>Christos Georgios Papaioannou (2023 – 2024)</li>\n<li>Christos Georgios Papaioannou (2025 – 2026)</li>',
      )
      .replace(/\((\d{4}) – (\d{4})\)/g, '($1 a $2)')
    return (
      <InstitutionSectionPage
        title="Conselheiros e ex-presidentes"
        introduction="Consulte a composição do Conselho Deliberativo a partir de dezembro de 2026 e os registros de mandatos anteriores."
        html={html}
      >
        <GovernanceLinks includeHistory />
        {councillors.map(({ id, title, names }) => (
          <GovernanceSection key={id} id={id} title={title}>
            {names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </GovernanceSection>
        ))}
        <h2>Mandatos anteriores e ex-presidentes</h2>
      </InstitutionSectionPage>
    )
  }
  if (slug === 'um-pouco-mais-sobre-a-grecia')
    return (
      <InstitutionSectionPage
        title={greeceRelationship.title}
        introduction={greeceRelationship.introduction}
      >
        <GreeceRelationship />
      </InstitutionSectionPage>
    )
  return (
    <InstitutionSectionPage
      title="Sobre a Coletividade"
      introduction={institutionDescriptions[slug]}
      html={pageBySlug[slug].content.replace(/^<h3>[\s\S]*?<\/h1>/, '')}
    />
  )
}
