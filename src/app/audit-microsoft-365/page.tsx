import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import styles from './audit.module.css';

export const metadata: Metadata = {
  ...pageMetadata(
    'Diagnostic Microsoft 365 en 15 minutes',
    'Un premier échange pour les dirigeants de PME de 10 à 250 salariés : licences Microsoft 365, sécurité et priorités.',
    '/audit-microsoft-365',
  ),
  robots: { index: false, follow: true },
};

const topics = [
  [
    '01',
    'Licences',
    'Repérez les abonnements à vérifier avant le prochain renouvellement.',
  ],
  [
    '02',
    'Sécurité',
    'Identifiez les comptes et les accès à examiner en priorité.',
  ],
  [
    '03',
    'Usages',
    'Décidez si Copilot ou une automatisation mérite un test, plutôt qu’un achat à l’aveugle.',
  ],
];

const script = [
  'Votre entreprise utilise Microsoft 365. Mais savez-vous exactement quelles licences sont utiles à vos équipes, et quels comptes méritent une vérification de sécurité ?',
  'En 15 minutes avec La Pépiite IT, on part d’une question concrète : qu’est-ce qui vous coûte trop cher, vous inquiète ou vous fait perdre du temps ? On regarde avec vous où commencer : licences, accès ou usages.',
  'Vous repartez avec une priorité à creuser et la prochaine étape. Pas besoin de nous donner accès à votre environnement. Si votre PME compte entre 10 et 250 salariés, choisissez votre créneau juste en dessous.',
];

function bookingUrl(raw: string | undefined) {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (
      url.origin === 'https://calendar.google.com' &&
      !url.username &&
      !url.password &&
      /^\/calendar\/appointments\/schedules\/[\w-]+\/?$/.test(url.pathname)
    ) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

export default function AuditMicrosoftPage() {
  const booking = bookingUrl(process.env.NEXT_PUBLIC_AUDIT_BOOKING_URL);
  const video = process.env.NEXT_PUBLIC_AUDIT_VIDEO_PATH;
  const videoPath =
    video && /^\/media\/[a-z0-9-]+\.mp4$/i.test(video) ? video : null;
  return (
    <main id="contenu" className={styles.page}>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>
            DIAGNOSTIC MICROSOFT 365 · PME DE 10 À 250 SALARIÉS
          </p>
          <h1>Microsoft 365 : où agir en premier ?</h1>
          <p className={styles.intro}>
            En 15 minutes, faites le point sur vos licences, vos accès et vos
            usages. Repartez avec une priorité à creuser dans votre PME.
          </p>
          <a className={styles.cta} href="#reservation">
            {booking
              ? 'Choisir mon créneau de 15 min'
              : 'Voir comment prendre rendez-vous'}
          </a>
          <p className={styles.note}>
            En visio · Aucun accès administrateur requis
          </p>
        </div>
        <div className={styles.video}>
          {videoPath ? (
            <video
              aria-label="Présentation du diagnostic Microsoft 365"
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
        <h2 id="sujets">Trois sujets. On commence par le vôtre.</h2>
        <div className={styles.grid}>
          {topics.map(([number, title, text]) => (
            <article key={number}>
              <p className={styles.eyebrow}>{number}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="reservation"
        className={styles.booking}
        aria-labelledby="booking-title"
      >
        <p className={styles.eyebrow}>LA PROCHAINE ÉTAPE</p>
        <h2 id="booking-title">Un premier échange de 15 minutes</h2>
        <p>
          Indiquez la taille de votre entreprise et le sujet que vous voulez
          aborder. Un ordre de grandeur suffit : ne partagez ni mot de passe ni
          document confidentiel.
        </p>
        {booking ? (
          <>
            <iframe
              className={styles.calendar}
              title="Créneaux de diagnostic Microsoft 365"
              src={booking}
              loading="lazy"
            />
            <a className={styles.secondary} href={booking}>
              Ouvrir le calendrier Google si le module ne s’affiche pas
            </a>
          </>
        ) : (
          <div className={styles.fallback}>
            <p>La réservation en ligne n’est pas encore disponible.</p>
            <a
              className={styles.cta}
              href="mailto:contact@lapepiite.com?subject=Diagnostic%20Microsoft%20365%20%E2%80%93%2015%20min"
            >
              Demander un créneau par e-mail
            </a>
          </div>
        )}
        <Link className={styles.secondary} href="/politique-de-confidentialite">
          Politique de confidentialité
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="questions">
        <h2 id="questions">Questions fréquentes</h2>
        <details>
          <summary>Est-ce un audit technique complet ?</summary>
          <p>
            Non. Ce premier diagnostic vous aide à décider quoi vérifier en
            premier. Un audit détaillé suppose un périmètre et des accès définis
            séparément.
          </p>
        </details>
        <details>
          <summary>Dois-je venir avec mon responsable informatique ?</summary>
          <p>
            Ce n’est pas nécessaire pour ce premier échange. Vous pouvez
            l’inviter si vous souhaitez aborder un sujet précis d’accès ou de
            sécurité.
          </p>
        </details>
        <details>
          <summary>De quoi ai-je besoin pour préparer l’échange ?</summary>
          <p>
            Du nombre approximatif de salariés, de votre question principale et,
            si vous la connaissez, de la date de renouvellement de vos licences.
          </p>
        </details>
      </section>
    </main>
  );
}
