import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/squads')({
  beforeLoad: () => {
    throw redirect({
      to: '/teams-directory',
    })
  },
})
