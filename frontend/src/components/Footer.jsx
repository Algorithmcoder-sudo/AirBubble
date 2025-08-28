import React from 'react';
import { Package, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useContactInfo } from '../hooks/useContact';
import { useCompanyData } from '../hooks/useCompanyData';
import { Button } from './ui/button';

const Footer = () => {
  const { contactInfo, loading: contactLoading } = useContactInfo();
  const { companyData, loading: companyLoading } = useCompanyData();

  // Navigation items (keeping static for now)
  const navigationData = {
    logo: "Mahavir Traders",
    menuItems: [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "About", path: "/about" },
      { name: "Contact", path: "/contact" }
    ]
  };

  if (contactLoading || companyLoading) {
    return (
      <footer className="bg-gradient-to-b from-[#0a0a0a] to-[#000000] text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="animate-spin w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#e8e8e8]">Loading...</p>
        </div>
      </footer>
    );
  }
  return (
    <footer className="bg-gradient-to-b from-[#0a0a0a] to-[#000000] text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#d4af37] opacity-3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f4d03f] opacity-2 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-lg flex items-center justify-center">
                  <Package className="text-[#0a0a0a] w-6 h-6" />
                </div>
                <span className="text-2xl font-serif font-semibold">
                  {companyData?.name || navigationData.logo}
                </span>
              </div>
              
              <p className="text-[#e8e8e8] text-lg leading-relaxed mb-8 max-w-md">
                {companyData?.description || "Premium packaging solutions crafted with precision and designed for excellence. Your trusted partner for all packaging needs since 2010."}
              </p>
              
              <div className="flex items-center space-x-4">
                <span className="text-[#d4af37] font-medium">Follow Us:</span>
                <div className="flex space-x-3">
                  {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2d2d2d] flex items-center justify-center hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-serif font-semibold mb-6 text-[#d4af37]">
                Quick Links
              </h3>
              <ul className="space-y-4">
                {navigationData.menuItems.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.path}
                      className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/catalog"
                    className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300"
                  >
                    Download Catalog
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-serif font-semibold mb-6 text-[#d4af37]">
                Contact Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-[#d4af37] mt-1" />
                  <div>
                    <p className="text-[#e8e8e8]">{contactInfo?.phone || "+91 98765 43210"}</p>
                    <p className="text-sm text-gray-400">Call Us Anytime</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-[#d4af37] mt-1" />
                  <div>
                    <p className="text-[#e8e8e8]">{contactInfo?.email || "info@mahavirtraders.com"}</p>
                    <p className="text-sm text-gray-400">Email Support</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#d4af37] mt-1" />
                  <div>
                    <p className="text-[#e8e8e8]">{contactInfo?.address || "Industrial Estate, Packaging Hub, Mumbai - 400001"}</p>
                    <p className="text-sm text-gray-400">Visit Our Office</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Newsletter Section */}
          <div className="border-t border-[#2d2d2d] mt-12 pt-12">
            <div className="max-w-md mx-auto text-center">
              <h3 className="text-xl font-serif font-semibold mb-4 text-[#d4af37]">
                Stay Updated
              </h3>
              <p className="text-[#e8e8e8] mb-6">
                Subscribe to get updates on new products and special offers
              </p>
              <div className="flex space-x-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-[#2d2d2d] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
                />
                <Button className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0a0a] font-semibold px-6 hover:scale-105 transition-transform duration-300">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-[#2d2d2d] py-8">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-gray-400">
              © 2024 Mahavir Traders. All rights reserved. | Premium Packaging Solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;