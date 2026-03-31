import React from "react";
import Process from "./Process.jsx";

const ProcessPage = () => {
    return (
        <div className="pt-[14vh] min-h-screen">
            <Process />

            {/* Additional Page Content */}
            <div className="max-w-[1400px] mx-auto px-10 pb-20 -mt-10">
                <div className="bg-orange-500 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Ready to start your first order?</h2>
                        <p className="text-orange-100 text-lg">Experience the freshest groceries delivered to your door following our proven process.</p>
                    </div>
                    <button className="bg-white text-orange-500 px-10 py-4 rounded-full font-bold text-lg hover:bg-zinc-100 transition duration-300 whitespace-nowrap">
                        Shop Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProcessPage;
