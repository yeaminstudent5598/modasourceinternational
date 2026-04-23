"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        alert("Message sent successfully! We will get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error sending message", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white font-sans">
      {/* Header */}
      <div className="bg-neutral-50 py-20 border-b border-neutral-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl text-neutral-800 tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
            Contact Us
          </h1>
          <p className="text-neutral-500 font-mono text-sm mt-4 tracking-wide">
            Get in touch with our global team for sourcing and design solutions.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left Side: Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl text-neutral-800 mb-8 font-light" style={{ fontFamily: "Georgia, serif" }}>
                Our Offices
              </h2>
              <div className="space-y-8 font-mono text-sm text-neutral-600 leading-relaxed">
                <div className="flex gap-4">
                  <MapPin className="text-amber-600 flex-shrink-0" size={20} />
                  <div>
                    <span className="text-neutral-900 font-bold block mb-1">Bangladesh</span>
                    Moda Source Ltd, 13th Floor, Autograph Tower, Banani, Dhaka.
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="text-amber-600 flex-shrink-0" size={20} />
                  <div>
                    <span className="text-neutral-900 font-bold block mb-1">Email Us</span>
                    hello@modasource.com
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-amber-600 flex-shrink-0" size={20} />
                  <div>
                    <span className="text-neutral-900 font-bold block mb-1">Call Us</span>
                    +880 1234-567890
                  </div>
                </div>
              </div>
            </div>

            {/* Map Mockup or Image */}
            <div className="aspect-video bg-neutral-100 rounded-sm overflow-hidden grayscale">
               <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80" 
                alt="Location" 
                className="w-full h-full object-cover opacity-60" 
               />
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-neutral-50 p-8 md:p-12 rounded-sm border border-neutral-100">
            <h2 className="text-2xl text-neutral-800 mb-8 font-light" style={{ fontFamily: "Georgia, serif" }}>
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-neutral-200 px-4 py-3 outline-none focus:border-amber-500 font-mono text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white border border-neutral-200 px-4 py-3 outline-none focus:border-amber-500 font-mono text-sm"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-white border border-neutral-200 px-4 py-3 outline-none focus:border-amber-500 font-mono text-sm"
              />
              <textarea
                required
                rows={6}
                placeholder="How can we help you?"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white border border-neutral-200 px-4 py-3 outline-none focus:border-amber-500 font-mono text-sm resize-none"
              ></textarea>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-neutral-800 text-white py-4 font-mono text-sm uppercase tracking-widest hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={16} />}
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}