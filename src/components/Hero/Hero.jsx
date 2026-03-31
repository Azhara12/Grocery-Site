import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button.jsx";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-white pt-48 lg:pt-24">
      {/* Background Style Accents */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-zinc-50 -skew-x-12 translate-x-1/3 z-0 hidden lg:block"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full z-0"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Side: Content */}
          <div className="space-y-12 animate-slide-up">
            <div className="space-y-6">


              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-zinc-900 leading-[1.1] tracking-tight">
                Organic <span className="text-orange-500">Goodness</span> <br />
                Delivered To <br />
                <span className="text-zinc-400">Your Door.</span>
              </h1>

              <p className="text-zinc-500 text-lg md:text-xl max-w-[520px] leading-relaxed font-medium">
                Experience the finest selection of locally sourced, 100% organic
                produce. We handle every harvest with care for your health.
              </p>
            </div>

            <div className="flex flex-wrap gap-5">
              <Button size="lg">
                Start Shopping
              </Button>
              <Button variant="secondary" size="lg">
                View Recipes
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-8 pt-4 border-t border-zinc-100 w-fit">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border-4 border-white bg-zinc-100 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=grocery${i}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-zinc-900 font-black text-xl leading-none">15,000+</p>
                <p className="text-zinc-400 text-sm font-bold">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Right Side: Visual */}
          <div className="relative animate-fade-in delay-300 mt-10 lg:mt-0">
            <div className="relative z-10 animate-float lg:scale-110">
              <img
                src={Grocery}
                alt="Fresh Organic Basket"
                className="w-full h-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.12)]"
              />
            </div>

            {/* Floating Info Badge - Adjusted position */}
            <div className="absolute bottom-1/4 -left-12 bg-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] z-20 animate-float delay-1000 hidden xl:flex items-center gap-4 border border-zinc-50">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-2xl">
                🌱
              </div>
              <div className="pr-4">
                <h4 className="font-black text-zinc-900 leading-tight">100% Organic</h4>
                <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-tight">Farm to Table</p>
              </div>
            </div>

            {/* Offer Circle - Adjusted position and size */}
            <div className="absolute -top-10 -right-4 lg:-top-6 lg:right-4 w-32 h-32 lg:w-40 lg:h-40 bg-orange-500 rounded-full flex flex-col items-center justify-center text-white p-4 text-center z-20 -rotate-12 shadow-2xl animate-pulse">
              <p className="font-black text-2xl lg:text-3xl leading-none">FREE</p>
              <p className="text-[10px] lg:text-xs font-black uppercase tracking-widest mt-1">Delivery</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

