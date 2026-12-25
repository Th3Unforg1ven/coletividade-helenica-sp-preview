import GalleryImage from './components/GalleryImage.jsx'
import { teachers } from './content/teachers.js'
import participantSeven from './assets/mosaico-participante-7.svg'
import { Languages } from 'lucide-react'
import { assetUrl } from './paths.js'
import './greek-learning-mosaic.css'

export default function GreekLearningMosaic() {
  return (
    <div className="experience-card__symbol greek-learning-frame">
      <div
        className="greek-learning-mosaic"
        aria-label="Turma on-line e professores de Grego Moderno"
      >
        {[1, 2, 3, 4, 5, 6, 7].map((number, index) => (
          <div
            className="greek-learning-mosaic__class"
            style={{ gridArea: `s${index}` }}
            key={number}
          >
            <GalleryImage
              src={
                number === 7
                  ? participantSeven
                  : assetUrl(`/images/aulas/mosaico-participante-${number}.svg`)
              }
              alt="Participante de uma aula on-line de grego"
              loading="lazy"
            />
          </div>
        ))}
        {teachers.map(([slug, name], index) => (
          <div
            className="greek-learning-mosaic__portrait"
            style={{ gridArea: `p${index}` }}
            key={slug}
          >
            <GalleryImage
              src={assetUrl(`/images/professores-grego/${slug}-retrato.jpg`)}
              alt={name}
              loading="lazy"
            />
          </div>
        ))}
      </div>
      <Languages strokeWidth={1} />
    </div>
  )
}
