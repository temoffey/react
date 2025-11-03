import './Row.css'
import Cell from './Cell.tsx'

interface RowProps {
  n: number,
  values: Array<string>,
  handler: Function,
}

function Row({ n, values, handler }: RowProps) {

  const cells = values.map((cell, m) => (<Cell n={n} m={m} value={cell} handler={handler} />))

  return (
    <div className="row">
      {cells}
    </div>
  )
}

export default Row
