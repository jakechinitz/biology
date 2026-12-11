import { STATUS_LABEL, type DisplayStatus } from '@/learning/status'

export function StatusDot(props: { status: DisplayStatus }) {
  return <span className={`status-dot status-dot--${props.status}`} title={STATUS_LABEL[props.status]} aria-label={STATUS_LABEL[props.status]} />
}
