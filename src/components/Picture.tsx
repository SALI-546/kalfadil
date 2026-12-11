import { useState } from 'react'

// cover recadre les images qui ont de larges marges vides, comme b22.png.
export function Picture({ file, alt, className = '', cover = false }: { file: string; alt: string; className?: string; cover?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center rounded-xl bg-mist p-4 text-center text-sm ${className}`}>
        Image indisponible : {alt}
      </div>
    )
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/renaissance/${file}`}
      alt={alt}
      className={`${cover ? 'object-cover' : 'object-contain'} ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
