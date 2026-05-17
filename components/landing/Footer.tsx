import Link from "next/link"
import { MosqueIcon } from "@/components/landing/icons"

const FOOTER_LINKS = {
  Platform: [
    { label: "Fitur", href: "#fitur" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Demo", href: "/al-ikhlas-demo" },
    { label: "Daftar Gratis", href: "/register" },
  ],
  Dukungan: [
    { label: "Panduan", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Hubungi Kami", href: "mailto:halo@masjidku.id" },
  ],
  "Ikuti Kami": [
    { label: "Instagram", href: "#" },
    { label: "WhatsApp", href: "#" },
    { label: "YouTube", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-amber-950 pt-14 pb-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <MosqueIcon size={24} />
              <span className="font-extrabold text-amber-200 text-base">MasjidKu</span>
            </div>
            <p className="text-xs text-amber-400/70 leading-relaxed max-w-[180px]">
              Platform manajemen masjid digital untuk Indonesia yang transparan dan modern.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-xs text-amber-400/60 hover:text-amber-300 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-amber-800/50 pt-6 flex flex-col sm:flex-row justify-between gap-2 items-center">
          <p className="text-xs text-amber-500/50">
            © 2025 MasjidKu. Dibuat dengan ❤️ untuk kemajuan masjid Indonesia.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-amber-500/50 hover:text-amber-400 transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-xs text-amber-500/50 hover:text-amber-400 transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
