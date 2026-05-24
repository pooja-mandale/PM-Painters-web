import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface NewsItem {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  fullContent: string;
  image: string;
  category: string;
}

const RecentNews = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Generate newsData with PM Painters related content
  const newsData: NewsItem[] = Array.from({ length: 5 }).map((_, i) => ({
    id: i,
    title: t(`recentNews.items.${i}.title`, `Painting Project ${i + 1}`),
    author: t("recentNews.author", "PM Painters Team"),
    date: t(`recentNews.items.${i}.date`, "2 days ago"),
    content: t(
      `recentNews.items.${i}.content`,
      `Professional painting services and latest project updates from PM Painters.`
    ),
    fullContent: t(
      `recentNews.items.${i}.fullContent`,
      `Detailed information about our latest painting project and services. We provide comprehensive painting solutions for residential and commercial properties.`
    ),
    image: `https://images.pexels.com/photos/${[
      '1669799', // house painting
      '6474471', // interior painting
      '6474472', // wall painting
      '1669754', // exterior painting
      '6474470'  // professional painting
    ][i]}/pexels-photo-${[
      '1669799', '6474471', '6474472', '1669754', '6474470'
    ][i]}.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop`,
    category: t(`recentNews.items.${i}.category`, "Painting Services"),
  }));

  // Auto-scroll effect on hover
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isHovered && scrollRef.current) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
          if (scrollRef.current.scrollLeft >= maxScroll) {
            scrollRef.current.scrollLeft = 0; // Reset to start
          } else {
            scrollRef.current.scrollLeft += 1; // Slower speed
          }
        }
      }, 30);
    }
    return () => clearInterval(interval);
  }, [isHovered]);

  // Drag to scroll functionality
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDown.current = true;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft || 0);
    scrollLeft.current = scrollRef.current?.scrollLeft || 0;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    setIsHovered(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseUp = () => {
    isDown.current = false;
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX.current) * 2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft.current - walk;
    }
  };

  const handleReadMore = (newsItem: NewsItem) => {
    navigate(`/news/${newsItem.id}`, { state: { newsItem } });
  };

  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      {/* Title Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
          {t("recentNews.title", "Latest Projects & News")}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
        <p className="text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
          {t("recentNews.description1", "Stay updated with our latest painting projects and industry insights.")}
          <br />
          {t("recentNews.description2", "Professional painting services that transform your spaces.")}
        </p>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing pb-4"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <div className="flex gap-6 px-6 md:px-12 snap-x snap-mandatory">
            {newsData.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={item.id}
                className="min-w-[320px] md:min-w-[380px] bg-white shadow-lg hover:shadow-2xl transition-all duration-500 rounded-xl overflow-hidden snap-start transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="relative overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover transform transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2 hover:text-purple-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                      {item.author}
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      {item.date}
                    </span>
                  </div>
                  
                  <hr className="border-gray-100 mb-4" />
                  
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed text-sm">
                    {item.content}
                  </p>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0px 6px 15px rgba(168, 85, 247, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleReadMore(item)}
                    className="group flex items-center gap-2 bg-gradient-to-r from-purple-600 to-yellow-500 text-white px-6 py-2.5 rounded-full transition-all duration-300 cursor-pointer font-bold text-sm"
                  >
                    {t("recentNews.readMore", "Read More")}
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Scroll Indicators */}
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: Math.ceil(newsData.length / 3) }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-gray-300 rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentNews;