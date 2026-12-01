export interface MediaRouteProps {
  params: Promise<{
    id: string
    type: string
  }>
}
