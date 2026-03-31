import React from "react";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const ContactUs = () => {
    return (
        <section className="pt-[14vh] min-h-screen bg-white">
            <div className="max-w-[1400px] mx-auto px-10 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h4>
                    <h2 className="text-5xl font-extrabold text-zinc-900 mb-6">Let's Get In <span className="text-orange-500">Touch</span></h2>
                    <p className="text-zinc-600 text-lg">Have questions about our products or process? Our team is here to help you 24/7. Reach out to us anytime!</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100 hover:shadow-lg transition duration-300">
                            <div className="w-12 h-12 bg-orange-500 text-white rounded-xl flex items-center justify-center text-2xl mb-6">
                                <HiOutlinePhone />
                            </div>
                            <h3 className="text-xl font-bold text-zinc-800 mb-2">Call Us</h3>
                            <p className="text-zinc-500">+1 (234) 567-890</p>
                            <p className="text-zinc-500">+1 (234) 987-654</p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100 hover:shadow-lg transition duration-300">
                            <div className="w-12 h-12 bg-orange-500 text-white rounded-xl flex items-center justify-center text-2xl mb-6">
                                <HiOutlineMail />
                            </div>
                            <h3 className="text-xl font-bold text-zinc-800 mb-2">Email Us</h3>
                            <p className="text-zinc-500">support@grocify.com</p>
                            <p className="text-zinc-500">info@grocify.com</p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100 hover:shadow-lg transition duration-300">
                            <div className="w-12 h-12 bg-orange-500 text-white rounded-xl flex items-center justify-center text-2xl mb-6">
                                <HiOutlineLocationMarker />
                            </div>
                            <h3 className="text-xl font-bold text-zinc-800 mb-2">Office</h3>
                            <p className="text-zinc-500">123 Fresh Way, Orchard Lane</p>
                            <p className="text-zinc-500">Organic City, OC 45678</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-2xl border border-zinc-100">
                        <form className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-zinc-700">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-6 py-4 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-orange-500 transition duration-300"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-zinc-700">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-6 py-4 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-orange-500 transition duration-300"
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-zinc-700">Subject</label>
                                <input
                                    type="text"
                                    placeholder="How can we help?"
                                    className="w-full px-6 py-4 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-orange-500 transition duration-300"
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-zinc-700">Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="Write your message here..."
                                    className="w-full px-6 py-4 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:border-orange-500 transition duration-300 resize-none"
                                ></textarea>
                            </div>
                            <div className="md:col-span-2">
                                <button className="w-full bg-orange-500 text-white py-5 rounded-xl font-bold text-lg hover:bg-orange-600 transition duration-300 shadow-xl shadow-orange-500/20">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Social Links */}
                <div className="mt-20 flex flex-col items-center">
                    <p className="text-zinc-400 font-medium mb-6 uppercase tracking-widest text-xs">Follow our journey</p>
                    <div className="flex gap-6">
                        {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, idx) => (
                            <a key={idx} href="#" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition duration-300 text-xl">
                                <Icon />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;
