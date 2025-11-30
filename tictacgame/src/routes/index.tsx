import { createFileRoute } from '@tanstack/react-router'
import TicTacToe from '../components/TicTacToe'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return <TicTacToe />
}
