import React from "react";
import aboutImg from "../../assets/about_us.png"; // I'll need to move the generated image here or reference it correctly.

const AboutUs = () => {
    return (
        <section className="pt-[14vh] min-h-screen bg-zinc-50">
            <div className="max-w-[1400px] mx-auto px-10 py-16">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Image Content */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-orange-500/10 rounded-2xl blur-xl group-hover:bg-orange-500/20 transition duration-500"></div>
                        <img
                            src={aboutImg}
                            alt="Our Story"
                            className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                            <p className="text-4xl font-bold text-orange-500">10+</p>
                            <p className="text-sm text-zinc-600 font-medium">Years of Excellence</p>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm">
                                Our Story
                            </h4>
                            <h2 className="text-5xl font-extrabold text-zinc-900 leading-tight">
                                Fresh Groceries, <br />
                                <span className="text-orange-500">Local Heart.</span>
                            </h2>
                            <p className="text-zinc-600 text-lg leading-relaxed">
                                Founded in 2015, Grocify started with a simple mission: to bring the freshest,
                                locally-sourced produce directly to your doorstep. What began as a small
                                neighborhood market has grown into a community staple, committed to
                                sustainability and quality.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-zinc-800">Organic First</h3>
                                <p className="text-zinc-500 text-sm">We prioritize pesticide-free and organic farming methods for your health.</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-zinc-800">Swift Delivery</h3>
                                <p className="text-zinc-500 text-sm">Our logistics network ensures your groceries arrive within hours of harvest.</p>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-orange-600 transition duration-300 transform hover:-translate-y-1">
                                Meet Our Farmers
                            </button>
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="mt-32">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-zinc-900">Why Choose Us?</h2>
                        <div className="w-20 h-1 bg-orange-500 mx-auto mt-4"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Direct from Farm", desc: "No middleman, just fresh produce from local farms to your kitchen." },
                            { title: "Eco-Friendly", desc: "Our packaging is 100% biodegradable and our deliveries are carbon neutral." },
                            { title: "Customer Obsessed", desc: "Your satisfaction is our top priority. We guarantee freshness or your money back." }
                        ].map((value, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-zinc-100">
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                                    <span className="text-orange-500 font-bold text-xl">{idx + 1}</span>
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-800 mb-4">{value.title}</h3>
                                <p className="text-zinc-500 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
