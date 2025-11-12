'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/blocks/Navbar';
import Footer from '@/components/blocks/Footer';
import RevealOnScroll from '@/utils/RevealOnScroll';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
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

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  ageGroup: string;
  imageUrl: string;
  category: string;
}

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState<string>('default');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
  async function fetchProducts() {
    try {
      const res = await fetch('http://localhost:8000/targetcomplex/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();

      console.log(data); 
      
    
      const filteredProducts = data.filter(
        (product: any) => product.pageId?.name.trim().toLowerCase() === 'iraguha pharmacy'
      );

      console.log(filteredProducts); 
      
      const normalized: Product[] = filteredProducts.map((p: any) => ({
        id: p._id,
        name: p.name,
        description: p.description,
        price: p.price,
        ageGroup: p.ageGroup,
        imageUrl: p.imageUrl,
        category: p.categoryId?.name || 'Uncategorized',
      }));

      setAllProducts(normalized);
    } catch (err) {
      console.error(err);
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  fetchProducts();
}, []);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'nameAsc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'nameDesc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'priceLow':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [allProducts, sortBy, searchQuery]);

  const groupedProducts = useMemo(() => {
    const groups: { [category: string]: Product[] } = {};
    filteredAndSortedProducts.forEach((product) => {
      if (!groups[product.category]) {
        groups[product.category] = [];
      }
      groups[product.category].push(product);
    });
    return groups;
  }, [filteredAndSortedProducts]);

  return (
    <main className="min-h-screen text-gray-900 bg-white">
      <Navbar links={navLinks} />

      <section className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:max-w-sm border border-gray-300 rounded px-4 py-2 text-sm"
            />
            <div>
              <label htmlFor="sort" className="mr-2 text-sm font-medium text-gray-700">
                Sort by:
              </label>
              <select
                id="sort"
                className="border border-gray-300 rounded px-3 py-2 text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="nameAsc">Name: A-Z</option>
                <option value="nameDesc">Name: Z-A</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {isLoading && (
        <div className="flex justify-center items-center min-h-screen">
          <div className="loader"></div>
        </div>
      )}

      {filteredAndSortedProducts.length === 0 && !isLoading && (
        <section className="max-w-7xl mx-auto px-6 pb-12 text-center">
          <h2 className="text-xl font-semibold text-[#207ae1]">No products available for Iraguha Pharmacy.</h2>
        </section>
      )}

      {filteredAndSortedProducts.length > 0 && (
        <>
          {Object.entries(groupedProducts).map(([category, products]) => (
            <section key={category} className="max-w-7xl mx-auto px-6 pb-12 relative">
              <RevealOnScroll>
                <h2 className="text-2xl font-semibold text-[#6fab1d] mb-4">{category}</h2>
              </RevealOnScroll>

              <RevealOnScroll>
                <div className="absolute -top-2 right-6 z-10 flex gap-2">
                  <button
                    className={`swiper-button-prev-${category.replace(/\s+/g, '-')}`}
                    aria-label="Previous"
                  >
                    <FaChevronLeft className="text-[#6fab1d] w-6 h-6 hover:scale-110 transition" />
                  </button>
                  <button
                    className={`swiper-button-next-${category.replace(/\s+/g, '-')}`}
                    aria-label="Next"
                  >
                    <FaChevronRight className="text-[#6fab1d] w-6 h-6 hover:scale-110 transition" />
                  </button>
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <Swiper
                  modules={[Navigation, Autoplay]}
                  spaceBetween={20}
                  slidesPerView={1.2}
                  navigation={{
                    nextEl: `.swiper-button-next-${category.replace(/\s+/g, '-')}`,
                    prevEl: `.swiper-button-prev-${category.replace(/\s+/g, '-')}`,
                  }}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  breakpoints={{
                    640: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                  }}
                  className="pt-8"
                >
                  {products.map((product) => (
                    <SwiperSlide key={product.id}>
                      <div className="bg-white border p-2 border-[#6fab1d] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-64 object-cover rounded-t-xl"
                        />
                        <div className="p-4 flex flex-col gap-2">
                          <h3 className="text-lg font-bold text-center text-[#207ae1]">{product.name}</h3>
                          <p className="text-sm text-center text-gray-800">{product.description}</p>
                          <div className="text-sm text-center text-gray-900">
                            <span className="font-bold"> {product.price} RWF</span>
                          </div>
                          <div className="text-sm text-center text-gray-700">
                            <span className="font-medium">Age Group: {product.ageGroup}</span>
                          </div>
                          <button className="mt-3 border-[#6fab1d] cursor-pointer border text-[#6fab1d] text-sm font-semibold py-2 rounded-lg transition hover:bg-[#6fab1d] hover:text-white">
                            Book The Product
                          </button>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </RevealOnScroll>
            </section>
          ))}
        </>
      )}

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
