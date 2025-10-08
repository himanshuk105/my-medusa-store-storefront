import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { Text, clx } from "@medusajs/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="bg-gradient-to-br from-[#CD7F32] to-[#FFAC1C] text-white mt-20">
      <div className="content-container flex flex-col w-full">
        <div className="flex flex-col gap-y-6 lg:flex-row items-start justify-between py-16">
          <div className="lg:max-w-md">
            <LocalizedClientLink
              href="/"
              className="text-2xl font-bold text-white hover:text-orange-100 transition-colors duration-200 flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">🥜</span>
              </div>
              KH Foods
            </LocalizedClientLink>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Your premium destination for artisanal roasted peanuts. Crafted
              with traditional methods and the finest ingredients for an
              exceptional snacking experience.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-sm">📱</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-sm">📧</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-sm">🌐</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 flex-1">
            <div className="flex flex-col gap-y-3">
              <h4 className="text-white font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <LocalizedClientLink
                    href="/"
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    Home
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/store"
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    Products
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/about"
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    About Us
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/contact"
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    Contact
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {collections && collections.length > 0 && (
              <div className="flex flex-col gap-y-3">
                <h4 className="text-white font-semibold mb-2">Our Products</h4>
                <ul className="space-y-2">
                  {collections?.slice(0, 4).map((c) => (
                    <li key={c.id}>
                      <LocalizedClientLink
                        className="text-white/80 hover:text-white transition-colors text-sm"
                        href={`/collections/${c.handle}`}
                      >
                        {c.title}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-y-3">
              <h4 className="text-white font-semibold mb-2">Contact Info</h4>
              <ul className="space-y-2">
                <li className="text-white/80 text-sm flex items-center gap-2">
                  <span>📞</span> (714) 639-1201
                </li>
                <li className="text-white/80 text-sm flex items-center gap-2">
                  <span>✉</span> contact@peanutstore.com
                </li>
                <li className="text-white/80 text-sm flex items-center gap-2">
                  <span>📍</span> Premium Quality Guaranteed
                </li>
                <li className="text-white/80 text-sm flex items-center gap-2">
                  <span>🚚</span> Free Shipping Within US
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-white/80 text-sm">
            <p>© {new Date().getFullYear()} KH Foods. All rights reserved.</p>
            <div className="flex gap-6 mt-3 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Wholesale
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
