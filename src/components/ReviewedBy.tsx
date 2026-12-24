import { Link } from 'react-router-dom'
import { useLocalePath } from '../i18n/useLang'
import { useCopy } from '../locales/copy'

interface ReviewedByProps {
  /** Last review date in human format, e.g. "April 2026". */
  date?: string
  /** Optional override of the default reviewer name. */
  reviewer?: string
}

/**
 * Visible E-E-A-T attribution stamp shown on guide-style pages right under
 * the H1 / intro. Pairs with the Person `author` in the page's Article
 * JSON-LD so search engines can connect the visible byline to the structured
 * author entity.
 */
export default function ReviewedBy({
  date,
  reviewer = 'Vesa Pesola',
}: ReviewedByProps) {
  const to = useLocalePath()
  const c = useCopy().reviewedBy
  return (
    <p className="st-pieni" role="note" aria-label={c.ariaLabel}>
      {c.reviewedLabel} {reviewer}, {date ?? c.resolvedDate}, <Link to={to('/editorial-policy')} className="st-linkki">{c.policyLabel}</Link>
    </p>
  )
}
