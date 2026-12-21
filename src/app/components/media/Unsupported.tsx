export default function Unsupported({ mediaType }: { mediaType: string }) {
  return (
    <h2 className = 'text-center'>you tried visiting an invalid media type ({mediaType})</h2>
  )
}
