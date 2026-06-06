import { CheckCircle2, Gift, BookOpen, Check } from 'lucide-react';

function VturbPlayer() {
  return (
    <div id="ifr_6a2498cc7652ff873fae6ac0_wrapper" style={{ margin: "0 auto", width: "100%", maxWidth: "400px" }}>
      <div style={{ position: "relative", paddingTop: "125%" }} id="ifr_6a2498cc7652ff873fae6ac0_aspect">
        <iframe
          id="ifr_6a2498cc7652ff873fae6ac0"
          src="https://scripts.converteai.net/25bc86e7-198a-45b3-b3a2-c5ac1b9d27f0/players/6a2498cc7652ff873fae6ac0/v4/embed.html"
          referrerPolicy="origin"
          frameBorder={0}
          allowFullScreen
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          title="See the Fun in Action"
        />
      </div>
    </div>
  );
}

function App() {
  const testimonials = [
    {
      text: "My daughter actually asked for the printed activities instead of her tablet. Amazing!",
      author: "Sarah M.",
    },
    {
      text: "Perfect for rainy days and long afternoons.",
      author: "Jennifer T.",
    },
    {
      text: "The activity cards are a lifesaver when traveling.",
      author: "Emily K.",
    },
    {
      text: "My son stayed engaged for hours. Highly recommended.",
      author: "Amanda R.",
    },
  ];

  return (
    <div className="bg-light-gray min-h-screen font-sans">
      {/* Hero Section */}
      <section className="pt-12 pb-12 px-4 md:px-8 md:pt-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-8 md:space-y-10 animate-in fade-in slide-in-from-left">
            <img
              src="https://i.ibb.co/jPttSxW1/Logo-4.webp"
              alt="Screen-Free Kids Logo"
              className="h-16 md:h-20 w-auto"
            />
            <div className="inline-block bg-gradient-to-r from-accent-blue/10 to-accent-green/10 border border-accent-blue/30 px-6 py-3 rounded-full">
              <p className="text-lg md:text-xl font-semibold text-navy">Is Too Much Screen Time Affecting Your Child's Personality?</p>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-tight max-w-4xl">
              In Just 7 Days, Your Child Can Have Fun While Spending{' '}
              <span className="text-accent-blue">Less Time on Screens</span>
            </h1>

            <h2 className="text-2xl md:text-4xl font-bold text-accent-green max-w-3xl">
              Easy-to-set-up activities using everyday household items
            </h2>

            <div className="flex justify-center w-full mt-4 md:mt-8">
              <img
                src="https://i.ibb.co/kb00PSP/Mokcup.webp"
                alt="Screen-Free Kids Ebook Mockup"
                className="w-full max-w-xs md:max-w-sm h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* See the Fun in Action Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">See the Fun in Action</h2>
          </div>

          <VturbPlayer />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-light-gray">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">Testimonials</h2>
          </div>

          <div className="flex flex-col items-center gap-4 md:gap-12">
            <img
              src="https://i.ibb.co/6R0ppjnK/Depoimento-1.png"
              alt="Testimonial 1"
              className="w-full max-w-2xl h-auto rounded-2xl"
            />
            <img
              src="https://i.ibb.co/B5MRtvtV/Depoimento-2.png"
              alt="Testimonial 2"
              className="w-full max-w-2xl h-auto rounded-2xl"
            />
            <img
              src="https://i.ibb.co/Tq7SRNfw/Depoimento-3.png"
              alt="Testimonial 3"
              className="w-full max-w-2xl h-auto rounded-2xl"
            />
            <img
              src="https://i.ibb.co/MDFt6s9G/Depoimento-4.png"
              alt="Testimonial 4"
              className="w-full max-w-2xl h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Why Reducing Screen Time Matters Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">Why Reducing Screen Time Matters</h2>
          </div>

          <div className="flex flex-col items-center gap-8 md:gap-12">
            <img
              src="https://i.ibb.co/gCZb82Q/Estudo-not-cia.webp"
              alt="Research study news about screen time effects"
              className="w-full max-w-3xl h-auto rounded-2xl"
            />
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl text-center">
              A growing number of studies suggest that excessive screen exposure during early childhood may negatively impact learning, attention, language development, and social skills.
            </p>
          </div>
        </div>
      </section>

      {/* Trusted by Thousands of Parents Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-light-gray">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">Trusted by Thousands of Parents</h2>
          </div>

          <div className="flex flex-col items-center gap-8 md:gap-10">
            <img
              src="https://i.ibb.co/0ws24B6/comunidade.webp"
              alt="Community of parents"
              className="w-full max-w-3xl h-auto rounded-2xl"
            />

            <p className="text-lg md:text-xl font-semibold text-navy text-center">These activities are for parents who want to:</p>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl">
              {[
                'Reduce screen time without daily arguments',
                'Keep their child entertained without relying on tablets or TV',
                "Encourage creativity, imagination, and independent play",
                'Help their child learn and develop important skills through fun activities',
                'Create more meaningful family moments away from screens',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-white p-4 md:p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-7 h-7 bg-accent-green rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">
              Order Today & Get 2 Exclusive Bonuses
            </h2>
            <div className="inline-block bg-yellow-100 border-2 border-yellow-400 px-4 py-2 rounded-full">
              <p className="text-xs md:text-sm font-bold text-yellow-800">FREE BONUS VALUE INCLUDED</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-light-gray to-white p-8 md:p-12 rounded-3xl hover:shadow-medium transition-all border-2 border-gray-100 hover:border-accent-blue/30 flex flex-col">
              <div className="bg-accent-blue inline-block px-3 py-1 rounded-full text-xs md:text-sm font-bold text-white mb-6">
                FREE BONUS #1
              </div>
              <div className="mb-6 flex-grow flex items-center justify-center">
                <img
                  src="https://i.ibb.co/8454ghXV/Bonus-2.webp"
                  alt="Bonus 1: Educational Bedtime Stories"
                  className="w-full max-w-xs h-auto rounded-2xl"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-navy mb-3">10 Educational Bedtime Stories</h3>
              <p className="text-sm md:text-base text-gray-600">A collection of engaging children's stories designed to improve reading habits, imagination, vocabulary, and learning.</p>
            </div>

            <div className="bg-gradient-to-br from-light-gray to-white p-8 md:p-12 rounded-3xl hover:shadow-medium transition-all border-2 border-gray-100 hover:border-accent-blue/30 flex flex-col">
              <div className="bg-accent-blue inline-block px-3 py-1 rounded-full text-xs md:text-sm font-bold text-white mb-6">
                FREE BONUS #2
              </div>
              <div className="mb-6 flex-grow flex items-center justify-center">
                <img
                  src="https://i.ibb.co/qM2yZf7d/Bonus-1.webp"
                  alt="Bonus 2: Printable Activity Cards"
                  className="w-full max-w-xs h-auto rounded-2xl"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-navy mb-3">Printable Activity Cards</h3>
              <p className="text-sm md:text-base text-gray-600">Ready-to-print activity cards that make it easy to keep kids entertained anywhere, anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Box Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-light-gray">
        <div className="max-w-lg mx-auto">
          <div className="bg-dark-navy text-white p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-dark-navy hover:border-accent-green/50 transition-colors">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">
              21 Activities to Get Your Child Off the Screen
            </h3>

            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-r from-accent-green/20 to-accent-blue/20 border border-accent-green/40 px-4 py-2 rounded-full">
                <p className="text-base font-semibold text-accent-green">+2 Bonus today only</p>
              </div>
            </div>

            <div className="mb-10 flex justify-center">
              <img
                src="https://i.ibb.co/kb00PSP/Mokcup.webp"
                alt="Screen-Free Kids Ebook Mockup"
                className="w-full max-w-xs rounded-2xl"
              />
            </div>

            <div className="space-y-3 mb-8 bg-white/5 p-6 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-sm md:text-base">Main Ebook</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-sm md:text-base">21 Activities to get your child off the screen</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-sm md:text-base">Bonus 1: 10 Educational Bedtime Stories</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-sm md:text-base">Bonus 2: Printable Activity Cards</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green flex-shrink-0" />
                <span className="text-sm md:text-base">Instant Digital Download</span>
              </div>
            </div>

            <div className="mb-8 text-center">
              <p className="text-white/50 text-xs md:text-sm mb-2">Regular Price</p>
              <p className="line-through text-white/30 text-lg md:text-xl mb-4">$29</p>
              <div className="space-y-2">
                <p className="text-accent-green font-bold text-xs md:text-sm">TODAY ONLY</p>
                <p className="text-6xl md:text-7xl font-bold text-center">$9</p>
                <p className="text-white/40 text-xs md:text-sm mt-2">We accept your local currency</p>
              </div>
            </div>

            <a href="https://pay.hotmart.com/P82205430L?checkoutMode=10" target="_blank" rel="noopener noreferrer" className="block w-full bg-accent-green hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 text-base md:text-lg mb-4 shadow-lg text-center">
              GET INSTANT ACCESS NOW
            </a>

            <div className="text-center">
              <p className="text-white/50 text-xs md:text-sm">
                <CheckCircle2 className="w-4 h-4 inline mr-1" />
                30-Day Satisfaction Guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-navy">Parents Are Loving It</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-light-gray p-6 md:p-8 rounded-3xl hover:shadow-medium transition-all border-2 border-gray-100 hover:border-yellow-400/50">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4 text-sm md:text-base">{testimonial.text}</p>
                <p className="font-semibold text-navy text-sm md:text-base">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-light-gray">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-navy leading-tight">
            Ready to Reduce Screen Time and Create More Meaningful Moments?
          </h2>
          <a href="https://pay.hotmart.com/P82205430L?checkoutMode=10" target="_blank" rel="noopener noreferrer" className="inline-block bg-accent-green hover:bg-green-600 text-white font-bold py-4 px-12 rounded-2xl transition-all duration-200 transform hover:scale-105 text-base md:text-lg shadow-lg">
            YES! GIVE ME INSTANT ACCESS
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-white py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center md:text-left">
              <h3 className="font-bold mb-2 md:mb-4">Screen-Free Kids</h3>
              <p className="text-white/60 text-xs md:text-sm">Empowering families to reduce screen time and boost creativity.</p>
            </div>
            <div className="flex justify-center items-center text-xs md:text-sm">
              <p className="text-white/60">Contact: <a href="mailto:contact@screenfreekids.com" className="text-white hover:text-accent-green transition-colors">contact@screenfreekids.com</a></p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-white/40 text-xs">© 2025 Screen-Free Kids. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
