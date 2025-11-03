import './Table.css'
import Row from './Row.tsx'

interface TableProps {
  values: Array<Array<string>>;
  handler: Function;
}

function Table({ values, handler }: TableProps) {

  const rows = values.map((row, n) => (<Row n={n} values={row} handler={handler} />))

  return (
    <div className="table">
      {rows}
    </div>
  )
}

export default Table
