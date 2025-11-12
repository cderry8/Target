'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import Navbar from '@/components/blocks/Navbar';
import Footer from '@/components/blocks/Footer';

import RevealOnScroll from '@/utils/RevealOnScroll';
import BlogSection from '@/components/blocks/Blog';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUserNurse,
  FaHeartbeat,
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

const mediaItems = [
  {
    src: "/images/staff1.jpg",
    title: "John Doe",
    role: "CEO & Founder",
    bio: "John has 10+ years of leadership experience and is passionate about innovation."
  },
  {
    src: "/images/staff2.jpg",
    title: "Jane Smith",
    role: "Project Manager",
    bio: "Jane specializes in managing cross-functional teams and ensuring timely delivery."
  },

];

const sliderImages = [
  "https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1588776814546-ec9b63c66060?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1580281657521-9b6ba3c7b3a1?auto=format&fit=crop&w=800&q=80",
];

const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' });



export default function CompanyPage() {
    const [index, setIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className={`${inter.className} text-gray-900`}>
      <Navbar links={navLinks} />


      <section className="min-h-screen flex flex-col justify-center bg-[#207ae1] text-white px-8 py-24">
        <RevealOnScroll>
          <h1 className="text-5xl font-extrabold max-w-4xl mx-auto text-center leading-tight">
            Delivering Trusted Healthcare Solutions Since 2012
          </h1>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="mt-8 text-lg max-w-3xl mx-auto text-center font-medium">
            Target Complex empowers communities with accessible pharmaceuticals, wellness products, and compassionate care across Rwanda.
          </p>
        </RevealOnScroll>

                  <button
  onClick={() => setIsModalOpen(true)}
  className="mt-8 mx-auto border cursor-pointer px-10 py-4 font-semibold bg-[#6fab1d] text-white transition duration-300"
>
  Read More
</button>

      </section>
{isModalOpen && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/50"
    onClick={() => setIsModalOpen(false)} 
  >
    <div
      className="bg-white p-8 rounded-lg shadow-lg max-w-5xl w-full relative text-gray-900"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        onClick={() => setIsModalOpen(false)}
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        aria-label="Close"
      >
        &times;
      </button>

      <h2 className="text-2xl text-center font-bold mb-4">More About Us</h2>
      <p className="text-sm leading-relaxed">
        Target Complex is committed to delivering comprehensive healthcare services,
        including pharmaceuticals, wellness products, and compassionate care.
        Serving communities across Rwanda since 2012, we prioritize accessibility,
        affordability, and quality in everything we offer.
      </p>
    </div>
  </div>
)}


       <section className="min-h-screen px-8 py-24">
      <RevealOnScroll>
        <h2 className="text-[#207ae1] text-4xl font-extrabold mb-20 text-center">
          ABOUT OUR STORY
        </h2>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Left */}
          <div className="order-2 md:order-1 p-8 border-l-4 border-[#6fab1d]">
            <h3 className="text-2xl font-semibold mb-4">Rooted in Care</h3>
            <p className="text-gray-900">
              Beginning with a modest pharmacy in Musanze, we committed to bringing quality medicines closer to the people. Our journey is built on trust and dedication to community health.
            </p>
          </div>

          {/* Middle Slider */}
          <div className="order-1 md:order-2 relative w-full h-[320px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={sliderImages[index]}
                alt="Pharmacy story"
                className="absolute w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1 }}
              />
            </AnimatePresence>
          </div>

          {/* Right */}
          <div className="order-3 p-8 border-r-4 border-[#207ae1]">
            <h3 className="text-2xl font-semibold mb-4">Innovation & Growth</h3>
            <p className="text-gray-900">
              Expanding beyond retail, our parapharmaceutical and wholesale divisions serve a growing nation. Our vision extends to clinics and manufacturing to serve you better.
            </p>
          </div>
        </div>
      </RevealOnScroll>

      {/* Commitment Box */}
      <RevealOnScroll>
        <div className="mt-20 bg-[#207ae1] rounded-xl p-12 text-white max-w-4xl mx-auto shadow-xl text-center">
          <h3 className="text-3xl font-bold mb-6">Our Commitment</h3>
          <p className="text-lg leading-relaxed">
            We strive to be the healthcare partner you trust — delivering quality products, expert advice, and compassionate service that supports the wellness of every Rwandan.
          </p>
        </div>
      </RevealOnScroll>
    </section>
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-6xl mx-auto w-full">
          <RevealOnScroll>
            <h2 className="text-3xl text-center font-bold text-[#207ae1] mb-12">What We Offer</h2>
          </RevealOnScroll>
          <RevealOnScroll>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Retail Pharmacy',
                  desc: 'Wide range of prescription and OTC products available locally.',
                  icon: '💊',
                },
                {
                  title: 'Parapharmaceuticals',
                  desc: 'Supplying healthcare and wellness items to pharmacies.',
                  icon: '🧴',
                },
                {
                  title: 'Wholesale Distribution',
                  desc: 'Nationwide delivery of medical and para-medical products.',
                  icon: '🚚',
                },

              ].map((item, idx) => (
                <div key={idx} className="bg-white shadow-md p-6 border-t-4 border-[#6fab1d]">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <BlogSection viewMoreLink='/health-target-parapharmatical-wholesale/mediacenter' />



      <section className="bg-white min-h-screen flex flex-col items-center justify-center px-6">
              <RevealOnScroll>
                <h2 className="text-3xl font-bold text-[#207ae1] mb-12 text-center">
                  STAFF MEMBERS
                </h2>
              </RevealOnScroll>
              <RevealOnScroll>
                <div className="overflow-hidden max-w-[350px] md:max-w-[900px]">
                  <motion.div
                    className="flex gap-6 w-max"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                  >
                    {[...mediaItems, ...mediaItems].map((item, idx) => (
                      <div
                        key={idx}
                        className="min-w-[300px] w-[300px] flex-shrink-0 rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                      >
      
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-60 object-cover"
                        />
      
      
                        <div className="p-5">
                          <h3 className="text-xl font-semibold text-gray-900">
                            {item.title}
                          </h3>
                          <p className="text-[#207ae1] font-medium mt-1">
                            {item.role}
                          </p>
                          <p className="text-gray-600 text-sm mt-3 line-clamp-3">
                            {item.bio}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </RevealOnScroll>
            </section>
      

<Footer
  customSection={
    <div>
      <h2 className="text-[#6fab1d] font-semibold uppercase mb-5 border-b-2 border-[#6fab1d] inline-block pb-1">
        Connect with us
      </h2>
      <div className="flex justify-center items-center gap-6">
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
