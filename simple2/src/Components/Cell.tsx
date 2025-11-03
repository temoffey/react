import './Cell.css'
import Icon from './Icon.tsx'

interface CellProps {
  n: number,
  m: number,
  value: string,
  handler: Function,
}

function Cell({ n, m, value, handler }: CellProps) {

  return (
    <div className="cell" onClick={() => handler(n, m)}>
      <Icon value={value} />
    </div>
  )
}

export default Cell
