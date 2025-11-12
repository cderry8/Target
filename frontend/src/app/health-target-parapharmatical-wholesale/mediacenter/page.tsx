'use client';

import Navbar from '@/components/blocks/Navbar';
import Footer from '@/components/blocks/Footer';
import RevealOnScroll from '@/utils/RevealOnScroll';
import {
    FaWhatsapp,
    FaInstagram,
    FaFacebookF,
    FaTwitter,
} from 'react-icons/fa';
const navLinks = [
  { href: '/health-target-parapharmatical-wholesale', label: 'Home' },
  { href: '/', label: 'Target Complex' },
      { href: '/health-target-parapharmatical-wholesale/mediacenter', label: 'media center' },
  { href: '/health-target-parapharmatical-wholesale/products', label: 'Products' },
  { href: '/health-target-parapharmatical-wholesale/contact', label: 'Contact', isButton: true },
];
export default function ContactPage() {
    return (
        <main className="bg-white text-gray-900">
            <Navbar links={navLinks} />

            <section className="min-h-screen px-6 py-10">
<div className="flex flex-wrap justify-center gap-8">
          
              <article
                key=""
                className="bg-white border-2 border-[#6fab1d] rounded-lg shadow-md overflow-hidden hover:shadow-[#6fab1d] transition-shadow duration-300 w-[300px]"
              >

                <div className="bg-[#f3fef0] text-center text-[#6fab1d] font-semibold px-4 py-2 text-sm">
                  <p className='text-center' >Iraguha Company</p>
                </div>

                <div className="relative group p-2 overflow-hidden">
                  <img
                    src={'/fallback-image.png'}
                    alt=""
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                    <a
                      href=""
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Play Video"
                      className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <svg
                        className="w-14 h-14 text-[#207ae1] cursor-pointer drop-shadow-lg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </a>
                </div>

                <div className="px-4 pb-6 text-gray-900">
                  <h3 className="text-lg font-bold text-center mb-2">New Medicine Unveiled</h3>
                  <p className='mb-4 text-gray-600 text-center' >this is a new product to be unveiled soon tht will help out </p>
                  <div className="text-sm text-center text-gray-800 font-medium">
                    <time dateTime={''}>
                     2025/08/01
                    </time>
                  </div>
                </div>
              </article>
          </div>
            </section>

            <Footer
                customSection={
                    <div>
                        <h2 className="text-[#6fab1d] font-semibold uppercase mb-5 border-b-2 border-[#6fab1d] inline-block pb-1">
                            Connect with us
                        </h2>
                        <div className="flex gap-6">
                            <a href="https://wa.me/250783117737" target="_blank" rel="noopener noreferrer">
                                <FaWhatsapp className="text-[#6fab1d] text-2xl hover:scale-110 transition" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                <FaInstagram className="text-[#6fab1d] text-2xl hover:scale-110 transition" />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                                <FaFacebookF className="text-[#6fab1d] text-2xl hover:scale-110 transition" />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                <FaTwitter className="text-[#6fab1d] text-2xl hover:scale-110 transition" />
                            </a>
                        </div>
                    </div>
                }
            />

        </main>
    );
}
