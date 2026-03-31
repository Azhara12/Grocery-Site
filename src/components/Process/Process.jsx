import React from "react";
import Heading from "../Heading/Heading";
import { TbCircleNumber1Filled,TbCircleNumber2Filled,TbCircleNumber3Filled,TbCircleNumber4Filled,} from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
  const renderSteps = steps.map((item) => {
    return (
      <div
        key={item.id} className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? "md:-mt-100" : ""}`}
      >
        <span className="flex w-18 h-18 mx-auto justify-center items-center text-white rounded-full text-8xl bg-zinc-800 outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed">
          {item.number}
        </span>

        <div className="mt-10">
          <div className="flex items-center justify-center gap-x-5">
            <span className="flex justify-center items-center text-2xl bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 rounded-full">
              {item.icon}
            </span>

            <h4 className="text-zinc-800 text-2xl font-bold">
              {item.title}
            </h4>
          </div>

          <p className="text-zinc-600 mt-2 text-center max-w-xs mx-auto">
            {item.para}
          </p>
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <div className="w-fit mr-auto">
          <Heading highlight="Our" heading="Process" />
        </div>

        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap items-center justify-center md:mt-20 mt-10 md:pt-40">
          {renderSteps}
        </div>
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1Filled />,
    title: "Sourcing",
    para: "It is a long established fact that a reader",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: "Manufacturing",
    para: "It is a long established fact that a reader",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: "Quality Control",
    para: "It is a long established fact that a reader",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: "Logistics",
    para: "It is a long established fact that a reader",
    icon: <BsTruck />,
  },
];