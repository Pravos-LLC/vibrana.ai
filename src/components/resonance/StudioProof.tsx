import { CLIENT_LOGOS, DELIVERED_LOGOS, LOGO_ROW_LABELS, NDA_SLOT_LABEL } from '@/src/logo-rows-content'
import { PublicDemoImg } from '../PublicDemoImage'
import { RedactedLogo } from '../proof/AnonymizedMark'

export function StudioProof() {
  return (
    <div className="res-logos">
      {([[LOGO_ROW_LABELS.clients, CLIENT_LOGOS], [LOGO_ROW_LABELS.delivered, DELIVERED_LOGOS]] as const).map(([label, logos]) => (
        <div key={label}>
          <div className="res-label">{label}</div>
          <ul>
            {logos.map(logo => (
              <li key={logo.name}>
                {logo.anonymized ? <RedactedLogo descriptor={NDA_SLOT_LABEL} /> : (
                  <PublicDemoImg src={logo.src} alt={logo.name} className="proof-logo" style={{ height: logo.height }} />
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
