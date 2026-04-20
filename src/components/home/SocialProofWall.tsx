import { CheckCircle2, Star, Quote, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function SocialProofWall() {
  return (
    <section className="py-24 bg-maroon-900 border-t border-gold-antique/10">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Certifications Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { 
              title: 'BIS Hallmark', 
              desc: 'Bureau of Indian Standards certified gold purity.',
              icon: <Award className="text-gold-bright" size={40} />,
              label: 'ID: HM-RT-2024'
            },
            { 
              title: '916 Purity', 
              desc: 'Guaranteed 22K 916 hallmarked jewellery sets.',
              icon: <CheckCircle2 className="text-gold-bright" size={40} />,
              label: 'Lifetime Guarantee'
            },
            { 
              title: 'Secure Payment', 
              desc: 'PCI-DSS compliant payments via Razorpay.',
              icon: <Award className="text-gold-bright" size={40} />,
              label: '256-bit Encrypted'
            }
          ].map((cert, i) => (
            <motion.div 
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 bg-maroon-800 border border-gold-antique/20 rounded-2xl text-center hover:border-gold-bright transition-all duration-500 perspective-1000"
            >
              <div className="mb-6 flex justify-center">{cert.icon}</div>
              <h3 className="text-2xl text-gold-bright mb-2">{cert.title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed mb-6">{cert.desc}</p>
              <div className="bg-maroon-900 py-2 rounded-full border border-gold-antique/10 text-[10px] uppercase tracking-widest text-gold-antique font-bold">
                {cert.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Media & Trusted Wall */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold-antique font-bold block mb-4">Trusted By</span>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {['The Hindu', 'Coimbatore Times', 'Fashion India', 'Gem Council', 'Hallmark India'].map(brand => (
              <span key={brand} className="text-xl md:text-3xl font-display font-bold text-cream-muted tracking-tighter cursor-default hover:text-gold-bright transition-colors">
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Reviews Block */}
        <div className="bg-maroon-800/50 backdrop-blur-md rounded-3xl p-8 md:p-16 border border-gold-antique/10">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-1 mb-4 text-gold-bright">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
              </div>
              <h2 className="text-4xl md:text-5xl text-cream-warm mb-4">Loved by 10,000+ Couples</h2>
              <p className="text-cream-muted text-sm leading-relaxed">The trusted choice for bridal and everyday gold jewellery in Coimbatore and beyond.</p>
            </div>
            
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { 
                  name: 'Priyanka Sharma', 
                  city: 'Coimbatore', 
                  text: 'The Navarathna choker I bought is absolutely stunning. The transparency in pricing with live rates is something I have never seen before.',
                  product: 'Navarathna Choker'
                },
                { 
                  name: 'Arjun Ramakrishnan', 
                  city: 'Chennai', 
                  text: 'Bought a wedding band online. The Shiprocket tracking was perfect and the 916 certification gave me peace of mind.',
                  product: 'Gold Wedding Band'
                }
              ].map((review) => (
                <div key={review.name} className="p-6 bg-maroon-900 border border-gold-antique/10 rounded-xl relative">
                  <Quote className="absolute top-4 right-4 text-gold-antique/20" size={32} />
                  <p className="text-cream-warm text-sm italic mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold-antique/20 flex items-center justify-center text-gold-bright font-bold">
                      {review.name[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gold-bright">{review.name}</h4>
                      <p className="text-[10px] text-cream-muted uppercase tracking-widest">{review.city} • {review.product}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
