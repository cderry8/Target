'use client';

import { FiPackage, FiPlusCircle, FiHome } from 'react-icons/fi';
import ProductCarousel from '@/components/blocks/Recentproducts';
import Description from '@/components/blocks/description';
import Hero, { LinkItem } from '@/components/blocks/Hero';
import Footer from '@/components/blocks/Footer';
import Blog from '@/components/blocks/Blog';
import RevealOnScroll from '@/utils/RevealOnScroll';
import Link from 'next/link';
import {
  FaUserNurse,
  FaHeartbeat,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from 'react-icons/fa';
import { IconType } from 'react-icons';

const departments = {
  "health-target-parapharmatical": [
    "Over-the-Counter Medicines",
    "Supplements",
    "Skin Care",
    "Baby Care",
  ],
  "iraguha-pharmacy": [
    "Prescription Medicines",
    "Diagnostics",
    "Personal Care",
    "Vitamins",
  ],
  "health-target-parapharmatical-wholesale": [
    "Bulk Medicines",
    "Hospital Supplies",
    "Medical Devices",
    "Laboratory Equipment",
  ],
} as const;

type DepartmentKey = keyof typeof departments;

const linkData: LinkItem[] = [
  { title: 'health target parapharmatical', href: '/health-target-parapharmatical', icon: FiPlusCircle },
  { title: 'iraguha pharmacy', href: '/iraguha-pharmacy', icon: FiPackage },
  { title: 'health target parapharmatical wholesale', href: '/health-target-parapharmatical-wholesale', icon: FiHome },
];

export default function Page() {

  const pages: {
    title: string;
    href: string;
    icon: IconType;
    key: DepartmentKey;
  }[] = [
    {
      title: 'Health Target Parapharmatical',
      href: '/health-target-parapharmatical',
      icon: FiPlusCircle,
      key: 'health-target-parapharmatical',
    },
    {
      title: 'Iraguha Pharmacy',
      href: '/iraguha-pharmacy',
      icon: FiPackage,
      key: 'iraguha-pharmacy',
    },
    {
      title: 'Health Target Parapharmatical Wholesale',
      href: '/health-target-parapharmatical-wholesale',
      icon: FiHome,
      key: 'health-target-parapharmatical-wholesale',
    },
  ];

  return (
    <>
      <main className="flex flex-col items-center justify-start w-full text-center md:py-0 pt-12 space-y-8 min-h-screen">
        <Hero
          title="TARGET COMPLEX"
          description="Providing trusted healthcare products, expert advice, and fast, reliable service to support the well-being of you and your family. Whether it's wholesale supplies, pharmacy needs, clinical care, or manufacturing, we’re here to ensure quality and care at every step."
          links={linkData}
        />


        <section className="w-full max-w-7xl px-4 mx-auto overflow-visible py-8">
          <RevealOnScroll>
            <h2 className="text-2xl text-center font-semibold mb-20 text-[#207ae1]">
              RECENT PRODUCTS
            </h2>
          </RevealOnScroll>
          <ProductCarousel />
        </section>

        <section className="w-full max-w-7xl px-4 mx-auto py-16">
          <RevealOnScroll>
            <h2 className="text-2xl text-center font-semibold mb-12 text-[#207ae1]">
              OUR MEDICAL DEPARTMENTS
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-8">
            {pages.map(({ title, href, icon: Icon, key }) => (
              <RevealOnScroll key={title}>
                <Link
                  href={href}
                  className="group block p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg hover:border-[#6fab1d] transition-all duration-300 bg-white"
                >
                  <div className="flex items-center mb-4">
                    <Icon className="w-8 h-8 text-[#6fab1d] mr-3" />
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#207ae1]">
                      {title}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-gray-800">
                    {departments[key].map((dept, idx) => (
                      <li key={idx} className="text-sm flex items-center">
                        <span className="w-2 h-2 bg-[#6fab1d] rounded-full mr-2"></span>
                        {dept}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 text-right text-[#207ae1] font-medium group-hover:underline">
                    View Products →
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <Description />
        <Blog />

        {/* Footer */}
        <footer className="w-full mt-10">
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
        </footer>
      </main>
    </>
  );
}
