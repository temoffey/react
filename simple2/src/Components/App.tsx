import { useState } from 'react'
import './App.css'
import Table from './Table.tsx'
import Icon from './Icon.tsx'

const size: number = 3;

function App() {
  const [values, setValues] = useState(Array(size).fill('').map(() => Array(size).fill('')))
  const [next, setNext] = useState('x')
  const [winner, setWinner] = useState('')

  function handler(n: number, m: number) {
    if (!winner && values[n][m] == '') {
      let newValues = values.slice()
      newValues[n][m] = next
      setValues(newValues)
      setWinner(testWinners(n, m))
      setNext(next == 'x' ? 'o' : 'x')
    }
  }

  function testWinners(r: number, c: number) {
    const size = values.length;
    const player = values[r][c];
    if (!player) return ''; // клетка пустая → победителя нет

    // Проверка строки
    if (values[r].every(cell => cell === player)) return player;

    // Проверка столбца
    if (values.every(row => row[c] === player)) return player;

    // Проверка главной диагонали (↘)
    if (r === c && values.every((row, i) => row[i] === player)) return player;

    // Проверка побочной диагонали (↙)
    if (r + c === size - 1 && values.every((row, i) => row[size - 1 - i] === player)) return player;

    // победителя нет, нужно проверить на ничью
    return values.some(row => row.includes('')) ? '' : '-';
  }

  function restart() {
    setWinner('')
    setValues(Array(size).fill('').map(() => Array(size).fill('')))
  }

  return (
    <>
      <h1>Крестики - Нолики</h1>
      {!winner && (<p>Следующий ход - <Icon value={next} /></p>)}
      {winner && (winner != '-') && (<p>Победитель - <Icon value={winner} /></p>)}
      {(winner == '-') && (<p>Ничья</p>)}
      <Table values={values} handler={handler} />
      <p>{winner && <button onClick={restart}>Повторить</button>}</p>
    </>
  )
}

export default App
