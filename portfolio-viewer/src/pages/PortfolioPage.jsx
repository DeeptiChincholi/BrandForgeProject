import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Sparkles, ExternalLink } from "lucide-react";

export default function PortfolioPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    fetch(`https://brandforgebackend.onrender.com/api/portfolio/${id}`)
      .then((res) => res.json())
      .then((portfolio) => {
        setData(portfolio);
        setTimeout(() => setIsLoaded(true), 100);
      });
  }, [id]);

  if (!data)
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white animate-pulse" />
        </div>
        <p className="mt-6 text-white text-xl font-light tracking-wide">Loading Portfolio...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className={`flex flex-col items-center justify-center text-center py-24 px-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Decorative Top Element */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 blur-2xl opacity-50 animate-pulse"></div>
            <Sparkles className="relative w-12 h-12 text-white animate-bounce" />
          </div>

          {/* Logo with Glow Effect */}
          {data.logoUrl && (
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse"></div>
              <img
                src={data.logoUrl}
                alt="Company Logo"
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/30 shadow-2xl object-cover backdrop-blur-sm transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          )}

          {/* Company Name with Gradient */}
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-fade-in">
            {data.businessName}
          </h1>

          {/* Description with Glass Effect */}
          <div className="max-w-3xl mx-auto mb-10">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <p className="text-lg md:text-xl text-gray-100 leading-relaxed">
                {data.description}
              </p>
            </div>
          </div>

          {/* CTA Button with Shine Effect */}
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-pink-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
            <span className="relative">Get in Touch</span>
            <ExternalLink className="relative w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          </a>
        </section>

        {/* CONTACT & SOCIAL SECTION */}
        <section
          id="contact"
          className={`max-w-7xl mx-auto px-6 pb-24 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Contact Information Card */}
            <div className="group backdrop-blur-xl bg-white/10 rounded-3xl p-8 md:p-10 border border-white/20 shadow-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl shadow-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-6">
                {data.email && (
                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/10 transition-colors group/item">
                    <div className="p-2 bg-purple-500/20 rounded-xl group-hover/item:bg-purple-500/30 transition-colors">
                      <Mail className="w-5 h-5 text-purple-300" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 mb-1">Email</p>
                      <a href={`mailto:${data.email}`} className="text-white hover:text-purple-300 transition-colors break-all font-medium">
                        {data.email}
                      </a>
                    </div>
                  </div>
                )}

                {data.phone && (
                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/10 transition-colors group/item">
                    <div className="p-2 bg-pink-500/20 rounded-xl group-hover/item:bg-pink-500/30 transition-colors">
                      <Phone className="w-5 h-5 text-pink-300" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 mb-1">Phone</p>
                      <a href={`tel:${data.phone}`} className="text-white hover:text-pink-300 transition-colors font-medium">
                        {data.phone}
                      </a>
                    </div>
                  </div>
                )}

                {data.address && (
                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/10 transition-colors group/item">
                    <div className="p-2 bg-indigo-500/20 rounded-xl group-hover/item:bg-indigo-500/30 transition-colors">
                      <MapPin className="w-5 h-5 text-indigo-300" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 mb-1">Address</p>
                      <p className="text-white font-medium leading-relaxed">
                        {data.address}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Social Media Card */}
            <div className="group backdrop-blur-xl bg-white/10 rounded-3xl p-8 md:p-10 border border-white/20 shadow-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-pink-600 rounded-2xl shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                  Connect With Us
                </h2>
              </div>

              <div className="space-y-4">
                {data.linkedin && (
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-500/20 to-blue-600/20 hover:from-blue-500/30 hover:to-blue-600/30 border border-blue-400/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="p-3 bg-blue-500 rounded-xl shadow-lg group-hover/link:scale-110 transition-transform">
                      <Linkedin className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-lg">LinkedIn</p>
                      <p className="text-blue-200 text-sm">Professional Network</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-blue-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                )}

                {data.twitter && (
                  <a
                    href={data.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-sky-500/20 to-sky-600/20 hover:from-sky-500/30 hover:to-sky-600/30 border border-sky-400/30 hover:border-sky-400/50 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="p-3 bg-sky-500 rounded-xl shadow-lg group-hover/link:scale-110 transition-transform">
                      <Twitter className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-lg">Twitter / X</p>
                      <p className="text-sky-200 text-sm">Follow our updates</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-sky-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                )}

                {data.instagram && (
                  <a
                    href={data.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-500/20 to-purple-600/20 hover:from-pink-500/30 hover:to-purple-600/30 border border-pink-400/30 hover:border-pink-400/50 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl shadow-lg group-hover/link:scale-110 transition-transform">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-lg">Instagram</p>
                      <p className="text-pink-200 text-sm">Visual Stories</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-pink-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                )}

                {!data.linkedin && !data.twitter && !data.instagram && (
                  <div className="text-center py-8 text-gray-400">
                    <p className="text-lg">No social media links available</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative py-12 text-center border-t border-white/10">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="relative flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
              <span className="text-gray-400">Powered by</span>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                BrandForge AI
              </span>
              <Sparkles className="w-5 h-5 text-pink-400 animate-pulse" />
            </div>
            <p className="text-sm text-gray-500">
              Creating beautiful portfolios with artificial intelligence
            </p>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .delay-1000 {
          animation-delay: 1s;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>
    </div>
  );
}
