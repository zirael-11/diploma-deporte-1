import { Link } from 'react-router-dom';
import { useShopTranslation } from '../i18n/useShopTranslation';

function RefereeScene({ label }) {
  return <svg className="forbidden-scene" viewBox="0 0 600 360" role="img" aria-label={label}>
    <ellipse cx="300" cy="313" rx="220" ry="25" fill="#7ccda4" opacity=".13" />
    <path d="M85 314h430" stroke="currentColor" strokeWidth="2" opacity=".12" />
    <ellipse cx="190" cy="310" rx="53" ry="10" fill="#142b22" opacity=".16" />
    <ellipse cx="419" cy="310" rx="53" ry="10" fill="#142b22" opacity=".16" />
    <g stroke="#2b3544" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Мягкие округлые формы и крупная голова судьи. */}
      <rect x="165" y="254" width="19" height="44" rx="9" fill="#f3c6a8" />
      <rect x="198" y="254" width="19" height="44" rx="9" fill="#f3c6a8" />
      <rect x="163" y="277" width="23" height="19" rx="5" fill="#fff7e9" />
      <rect x="196" y="277" width="23" height="19" rx="5" fill="#fff7e9" />
      <path d="M166 293q-20 0-21 12 0 8 12 8h27v-16q-8 4-18-4zm48 0q20 0 22 12 0 8-12 8h-27v-16q8 4 17-4z" fill="#344152" />
      <path d="M160 230h62v29q0 10-12 10h-12l-7-17-7 17h-13q-12 0-12-10z" fill="#344152" />
      <path d="M166 181q-19 17-23 34l10 23" fill="none" stroke="#f3c6a8" strokeWidth="20" />
      <circle cx="155" cy="239" r="12" fill="#f3c6a8" />
      <path d="M165 175q-13 5-19 22l18 9 16-20" fill="#ffe08b" />
      <path d="M169 169q22-12 43 0 13 7 14 23l3 39q-35 13-76 0l3-39q1-16 13-23z" fill="#ffe08b" />
      <path d="M176 171q15 15 30 0" fill="none" stroke="#d4a745" strokeWidth="5" />
      <rect x="179" y="153" width="23" height="22" rx="10" fill="#f3c6a8" />
      <path d="M184 180l7 20 6-20" fill="none" strokeWidth="2" />
      <rect x="186" y="199" width="15" height="9" rx="4" fill="#627181" />
      {/* Плечо и локоть вращаются отдельно вокруг своих суставов. */}
      <g transform="translate(216 184)">
        <g className="referee-card-arm">
          <path d="M0 0L24-28" fill="none" stroke="#2b3544" strokeWidth="23" />
          <path d="M0 0L24-28" fill="none" stroke="#f3c6a8" strokeWidth="18" />
          <path d="M-8-5q6-10 14-13l15 15L7 9z" fill="#ffe08b" />
          <g transform="translate(24 -28)">
            <g className="referee-card-forearm">
              <path d="M0 0V-57" fill="none" stroke="#2b3544" strokeWidth="23" />
              <path d="M0 0V-57" fill="none" stroke="#f3c6a8" strokeWidth="18" />
              <path d="M-7-2q7 4 14 0" fill="none" stroke="#d9a88a" strokeWidth="2" />
              <rect x="-18" y="-127" width="36" height="53" rx="5" fill="#f36c76" />
              <path d="M-10-117v18" stroke="#ffb7bd" strokeWidth="3" />
              <path d="M-8-55v-17q0-5 4-5h14q5 0 5 5v12q0 8-8 10H0q-8 0-8-5z" fill="#f3c6a8" />
              <path d="M-8-66q-5-7-1-10 3-2 6 2l5 5" fill="#f8d3b8" />
              <path d="M3-75v6m6-6v6" fill="none" stroke="#d9a88a" strokeWidth="1.5" />
            </g>
          </g>
        </g>
      </g>
      <circle cx="148" cy="125" r="10" fill="#f3c6a8" />
      <circle cx="232" cy="125" r="10" fill="#f3c6a8" />
      <rect x="148" y="80" width="84" height="87" rx="39" fill="#f8d3b8" />
      <path d="M149 119q-10-36 13-44 0-18 20-12 14-14 27-1 27-2 29 26l-7 29-11-21q-30 16-57 3z" fill="#64504d" />
      <g stroke="none">
        <ellipse cx="173" cy="126" rx="8" ry="11" fill="#fffdf5" />
        <ellipse cx="208" cy="126" rx="8" ry="11" fill="#fffdf5" />
        <ellipse cx="175" cy="128" rx="4" ry="6" fill="#354052" />
        <ellipse cx="210" cy="128" rx="4" ry="6" fill="#354052" />
        <circle cx="176" cy="125" r="1.5" fill="#fff" />
        <circle cx="211" cy="125" r="1.5" fill="#fff" />
        <ellipse cx="164" cy="141" rx="8" ry="4" fill="#edaa9b" opacity=".65" />
        <ellipse cx="216" cy="141" rx="8" ry="4" fill="#edaa9b" opacity=".65" />
      </g>
      <path d="M169 112q5-4 10-1m24 0q6-4 11 1m-27 25q4 3 7 0m-14 9q10 10 22 0" fill="none" />
      {/* Удивлённый футболист с большими глазами и округлой формой. */}
      <rect x="395" y="254" width="19" height="44" rx="9" fill="#c99273" />
      <rect x="429" y="254" width="19" height="44" rx="9" fill="#c99273" />
      <rect x="393" y="277" width="23" height="19" rx="5" fill="#fff7e9" />
      <rect x="427" y="277" width="23" height="19" rx="5" fill="#fff7e9" />
      <path d="M396 293q-21 0-22 12 0 8 12 8h28v-16q-8 4-18-4zm49 0q20 0 22 12 0 8-12 8h-27v-16q8 4 17-4z" fill="#607792" />
      <path d="M389 230h62v29q0 10-12 10h-12l-7-17-7 17h-13q-12 0-12-10z" fill="#607792" />
      <g className="footballer-arm-left">
        <path d="M396 181l-31-10-18-21" fill="none" stroke="#c99273" strokeWidth="20" />
        <circle cx="345" cy="148" r="12" fill="#c99273" />
        <path d="M395 170l-18-2-5 21 19 8" fill="#90d8b0" />
      </g>
      <g className="footballer-arm-right">
        <path d="M442 181l29-10 18-21" fill="none" stroke="#c99273" strokeWidth="20" />
        <circle cx="491" cy="148" r="12" fill="#c99273" />
        <path d="M445 170l18-2 5 21-19 8" fill="#90d8b0" />
      </g>
      <path d="M399 169q22-12 43 0 13 7 14 23l3 39q-35 13-76 0l3-39q1-16 13-23z" fill="#90d8b0" />
      <path d="M405 172q15 15 30 0" fill="none" stroke="#f2fff4" strokeWidth="6" />
      <path d="M414 196h17l-11 20" stroke="#f2fff4" strokeWidth="5" fill="none" />
      <rect x="408" y="153" width="23" height="22" rx="10" fill="#c99273" />
      <circle cx="377" cy="125" r="10" fill="#c99273" />
      <circle cx="461" cy="125" r="10" fill="#c99273" />
      <rect x="377" y="80" width="84" height="87" rx="39" fill="#dba788" />
      <path d="M378 119q-12-17-2-30-7-18 11-24 5-20 24-12 16-16 29 0 22-4 27 18 18 12 4 29l-10 19-9-25q-9 9-18-1-10 11-20 0-13 11-23 0z" fill="#4e4246" />
      <g stroke="none">
        <ellipse cx="402" cy="126" rx="9" ry="12" fill="#fffdf5" />
        <ellipse cx="437" cy="126" rx="9" ry="12" fill="#fffdf5" />
        <ellipse cx="400" cy="128" rx="4.5" ry="6.5" fill="#354052" />
        <ellipse cx="435" cy="128" rx="4.5" ry="6.5" fill="#354052" />
        <circle cx="401" cy="124" r="2" fill="#fff" />
        <circle cx="436" cy="124" r="2" fill="#fff" />
        <ellipse cx="391" cy="142" rx="8" ry="4" fill="#c77c78" opacity=".6" />
        <ellipse cx="449" cy="142" rx="8" ry="4" fill="#c77c78" opacity=".6" />
      </g>
      <path d="M396 110l12-4m23 0 12 4m-27 27q4 3 7 0" fill="none" />
      <ellipse cx="420" cy="150" rx="6" ry="7" fill="#8c5d57" strokeWidth="2" />
    </g>
    <g className="card-surprise-lines" fill="none" stroke="#f36c76" strokeWidth="4" strokeLinecap="round">
      <path d="M276 57l12-4m-17-9 8-10m-22-4 1-12" />
    </g>
  </svg>;
}

export default function Forbidden() {
  const { t } = useShopTranslation();
  return <main className="not-found-page forbidden-page" aria-labelledby="forbidden-title">
    <p className="forbidden-badge">403 <span aria-hidden="true">·</span> {t('error403.badge')}</p>
    <RefereeScene label={t('error403.scene')} />
    <h1 id="forbidden-title">{t('error403.title')}</h1>
    <p className="not-found-description">{t('error403.description')}</p>
    <Link className="not-found-home" to="/">{t('error404.home')} <span aria-hidden="true">→</span></Link>
    <p className="forbidden-footnote">{t('error403.footnote')}</p>
  </main>;
}
