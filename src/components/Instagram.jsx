import { Instagram as IgIcon, QrCode } from 'lucide-react'
import { company } from '../data/content'

// Drop the ORIGINAL QR file at src/assets/instagram-qr.png (or .jpg/.webp) – it is picked up automatically.
const found = import.meta.glob('../assets/instagram-qr.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const qrSrc = Object.values(found)[0]

export default function Instagram() {
  return (
    <section id="instagram" className="bg-neutral-50 py-20">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div>
          <IgIcon className="text-brand" size={32} strokeWidth={1.5} aria-hidden="true" />
          <h2 className="h2 mt-4">Follow Our Works</h2>
          <p className="mt-3 text-lg text-neutral-600">{company.instagramHandle}</p>
          <a href={company.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-dark mt-8">Visit Instagram Profile</a>
        </div>
        <div className="mx-auto w-60 rounded-lg border border-neutral-200 bg-white p-4">
          {qrSrc ? (
            <img src={qrSrc} alt={`Scan to follow ${company.instagramHandle} on Instagram`} className="w-full" />
          ) : (
            <div className="flex aspect-square flex-col items-center justify-center border border-dashed border-neutral-300 p-4 text-center text-sm">
              <QrCode size={36} className="text-neutral-400" aria-hidden="true" />
              <p className="mt-3 font-medium">Instagram QR pending</p>
              <p className="mt-1 text-xs text-neutral-500">Add the original as src/assets/instagram-qr.png</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
