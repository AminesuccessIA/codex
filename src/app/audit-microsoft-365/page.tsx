import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import styles from './audit.module.css';

export const metadata: Metadata = {
  ...pageMetadata(
    'Audit Microsoft 365 gratuit',
    'Votre PME paie Microsoft 365 : licences, sécurité, usages et Copilot passés au crible. Un état des lieux clair, gratuit et sans engagement.',
    '/audit-microsoft-365',
  ),
  robots: { index: false, follow: true },
};

const topics = [
  [
    '01',
    'Licences et coûts',
    'Qui paie quoi, pour quels usages réels. Les licences dormantes, les doublons et les plans surdimensionnés ressortent noir sur blanc.',
  ],
  [
    '02',
    'Sécurité et accès',
    'Comptes d’anciens salariés encore actifs, double authentification, droits d’administration, partages externes. Les failles les plus fréquentes en PME.',
  ],
  [
    '03',
    'Usages des équipes',
    'Teams, SharePoint, OneDrive : ce qui est vraiment utilisé, ce qui dort, et ce qui ferait gagner du temps à vos équipes au quotidien.',
  ],
  [
    '04',
    'Copilot et IA',
    'Votre environnement est-il prêt pour Copilot ? Données rangées, droits propres, licences adaptées. Sinon, vous payez pour un outil qui répond à côté.',
  ],
];

const deliverables = [
  'Un état des lieux factuel de vos licences, de vos accès et de vos usages.',
  'Les risques de sécurité repérés, classés par gravité.',
  'Les économies possibles, chiffrées quand les données le permettent.',
  'Un plan d’action priorisé : quoi faire, dans quel ordre, et ce que ça change.',
];

const steps = [
  [
    '01',
    'Vous déposez la demande',
    'La réservation ci-dessous, une minute. Aucun accès à votre environnement n’est demandé à ce stade.',
  ],
  [
    '02',
    'Échange de cadrage',
    'Julien Ezonga vous recontacte pour comprendre votre situation : effectif, outils en place, ce qui vous gêne aujourd’hui.',
  ],
  [
    '03',
    'Restitution claire',
    'Vous recevez l’état des lieux et un plan d’action priorisé, chiffré quand c’est possible. Vous décidez ensuite, sans engagement.',
  ],
];

const script = [
  'Votre entreprise utilise Microsoft 365. Mais savez-vous exactement quelles licences sont utiles à vos équipes, et quels comptes méritent une vérification de sécurité ?',
  'En 15 minutes avec La Pépiite IT, on part d’une question concrète : qu’est-ce qui vous coûte trop cher, vous inquiète ou vous fait perdre du temps ? On regarde avec vous où commencer : licences, accès ou usages.',
  'Vous repartez avec une priorité à creuser et la prochaine étape. Pas besoin de nous donner accès à votre environnement : choisissez votre créneau juste en dessous.',
];

function calUrl(raw: string | undefined) {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (
      url.origin === 'https://cal.com' &&
      !url.username &&
      !url.password &&
      /^\/[\w-]+\/[\w-]+\/?$/.test(url.pathname)
    ) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

export default function AuditMicrosoftPage() {
  const cal = calUrl(process.env.NEXT_PUBLIC_AUDIT_CAL_URL);
  const video = process.env.NEXT_PUBLIC_AUDIT_VIDEO_PATH;
  const videoPath =
    video && /^\/media\/[a-z0-9-]+\.mp4$/i.test(video) ? video : null;
  return (
    <main id="contenu" className={styles.page}>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>AUDIT EXPRESS MICROSOFT 365, GRATUIT</p>
          <h1>
            Votre PME paie Microsoft 365. Savez-vous ce que vous en utilisez
            vraiment ?
          </h1>
          <p className={styles.intro}>
            Licences dormantes, accès ouverts depuis des années, outils payés
            et jamais ouverts : la plupart des PME perdent de l’argent et
            prennent des risques sans le savoir. Nous regardons votre situation
            point par point, et vous repartez avec un état des lieux clair.
          </p>
          <a className={styles.cta} href="#reservation">
            Demander mon audit gratuit
          </a>
          <p className={styles.note}>
            Pour les dirigeants de PME. Sans engagement, sans jargon.
          </p>
        </div>
        <div className={styles.video}>
          {videoPath ? (
            <video
              aria-label="Présentation de l’audit Microsoft 365"
              controls
              playsInline
              preload="metadata"
              src={videoPath}
            >
              <track
                kind="captions"
                srcLang="fr"
                label="Français"
                src={videoPath.replace(/\.mp4$/i, '.vtt')}
                default
              />
            </video>
          ) : null}
          <div className={styles.transcript}>
            <p className={styles.eyebrow}>AVANT LE RENDEZ-VOUS</p>
            <h2>À quoi servent ces 15 minutes ?</h2>
            {script.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sujets">
        <h2 id="sujets">Ce que l’audit passe au crible</h2>
        <div className={`${styles.grid} ${styles.gridFour}`}>
          {topics.map(([number, title, text]) => (
            <article key={number}>
              <p className={styles.eyebrow}>{number}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="livrables">
        <h2 id="livrables">Ce que vous recevez</h2>
        <div className={`${styles.grid} ${styles.gridFour}`}>
          {deliverables.map((text) => (
            <article key={text}>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className={styles.closing}>
          Vous gardez la main du début à la fin : aucune modification de votre
          environnement sans votre accord.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="etapes">
        <h2 id="etapes">Comment ça se passe</h2>
        <div className={styles.grid}>
          {steps.map(([number, title, text]) => (
            <article key={number}>
              <p className={styles.eyebrow}>{number}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className={styles.closing}>
          L’audit est mené par Julien Ezonga, fondateur de La Pépiite IT,
          intégrateur Microsoft en région parisienne. C’est lui qui vous
          recontacte, pas un centre d’appels.
        </p>
      </section>

      <section
        id="reservation"
        className={styles.booking}
        aria-labelledby="booking-title"
      >
        <p className={styles.eyebrow}>LA PROCHAINE ÉTAPE</p>
        <h2 id="booking-title">Demander votre audit gratuit</h2>
        <p>Choisissez le créneau qui vous convient pour l’échange de cadrage.</p>
        {cal ? (
          <>
            <a
              className={styles.cta}
              href={cal}
              target="_blank"
              rel="noreferrer"
            >
              Réserver mon créneau
            </a>
            <iframe
              className={styles.embed}
              title="Réserver l’échange de cadrage sur Cal.com"
              src={cal}
              loading="lazy"
            />
            <a
              className={styles.secondary}
              href={cal}
              target="_blank"
              rel="noreferrer"
            >
              Ouvrir Cal.com si le module ne s’affiche pas
            </a>
          </>
        ) : (
          <div className={styles.fallback}>
            <p>La réservation en ligne n’est pas encore disponible.</p>
            <a
              className={styles.cta}
              href="mailto:contact@lapepiite.com?subject=Audit%20Microsoft%20365%20gratuit"
            >
              Demander mon audit gratuit par e-mail
            </a>
          </div>
        )}
        <p className={styles.note}>
          Gratuit et sans engagement. Aucun accès à votre environnement demandé
          à ce stade.
        </p>
        <Link className={styles.secondary} href="/politique-de-confidentialite">
          Politique de confidentialité
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="questions">
        <h2 id="questions">Questions fréquentes</h2>
        <details>
          <summary>Pourquoi gratuit ?</summary>
          <p>
            Parce que l’audit est notre façon de faire connaissance. Si le plan
            d’action vous convient, nous pourrons le réaliser ensemble. Sinon,
            vous gardez l’état des lieux et vous avancez de votre côté.
          </p>
        </details>
        <details>
          <summary>Faut-il vous donner un accès administrateur ?</summary>
          <p>
            Pas pour commencer. L’échange de cadrage se fait sans accès. Si un
            examen technique plus poussé est utile, il se fait avec votre
            accord écrit, en lecture seule, et vous gardez la main à tout
            moment.
          </p>
        </details>
        <details>
          <summary>
            Nous ne sommes pas encore sur Microsoft 365, c’est pour nous ?
          </summary>
          <p>
            Oui. Si vous êtes sur un autre outil ou sur des licences éparses,
            l’audit sert à comparer votre situation actuelle avec ce que
            Microsoft 365 changerait concrètement, coûts compris.
          </p>
        </details>
        <details>
          <summary>Que faites-vous de mes coordonnées ?</summary>
          <p>
            Elles servent uniquement à vous recontacter au sujet de cet audit.
            Pas de revente, pas de démarchage par des tiers.
          </p>
        </details>
      </section>
    </main>
  );
}
