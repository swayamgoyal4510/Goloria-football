import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/squads_/$teamId')({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: '/teams/$teamId',
      params: { teamId: params.teamId }
    })
  },
})
