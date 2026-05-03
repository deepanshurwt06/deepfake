import React from "react";
import { UploadCloud, Video, Brain, ShieldCheck } from "lucide-react";
import Header from "@/components/common/Header";

const Page = () => {
  const steps = [
    {
      title: "Upload Video",
      description:
        "Securely upload your video. Our system ensures safe transfer and prepares it for deep analysis.",
      points: ["Secure upload", "Supports multiple formats", "Fast processing"],
      icon: UploadCloud,
    },
    {
      title: "Frame & Face Analysis",
      description:
        "We extract frames and detect faces to analyze visual inconsistencies and manipulation patterns.",
      points: [
        "Frame-by-frame processing",
        "Face detection",
        "Pattern recognition",
      ],
      icon: Video,
    },
    {
      title: "AI Model Processing",
      description:
        "Advanced deep learning models analyze extracted features to detect deepfake signals.",
      points: [
        "Feature extraction",
        "Neural network analysis",
        "High accuracy detection",
      ],
      icon: Brain,
    },
    {
      title: "Result & Confidence",
      description:
        "Receive a clear result with a confidence score indicating the likelihood of manipulation.",
      points: [
        "Real vs Fake classification",
        "Confidence score",
        "Instant results",
      ],
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="flex w-full flex-col bg-[#000814] text-white min-h-screen">
      <Header />

      <div className="px-6 flex justify-center flex-col items-center md:px-16 py-16">

        {/* 🔹 HERO */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
            Restoring Trust in the{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Digital World
            </span>
          </h1>

          <p className="text-blue-200/80 max-w-lg mx-auto text-sm md:text-base tracking-wide">
            Our deepfake detection system leverages advanced AI to identify
            manipulated media and ensure authenticity in the age of generative AI.
          </p>
        </div>

        {/* 🔹 STEPS */}
        <div className="space-y-24 max-w-6xl xl:max-w-[1200px] mx-auto w-full">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isReverse = index % 2 !== 0;

            return (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center 
                gap-10 md:gap-14 lg:gap-20 xl:gap-28
                ${isReverse ? "md:flex-row-reverse" : ""}`}
              >
                
                {/* 🟣 CONTENT */}
                <div className="flex-1 max-w-lg md:max-w-xl">

                  <div className="mb-3">
                    <span className="inline-block p-2.5 rounded-xl bg-[#0f172a] border border-gray-800">
                      <Icon className="text-blue-400 w-5 h-5 md:w-6 md:h-6" />
                    </span>
                  </div>

                  <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-3">
                    {step.title}
                  </h2>

                  <p className="text-gray-400 mb-5 leading-relaxed text-sm md:text-base">
                    {step.description}
                  </p>

                  {/* ✅ POINTS */}
                  <ul className="space-y-2">
                    {step.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-gray-300 text-xs md:text-sm"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 🔵 CARD */}
                <div className="flex-1 flex justify-center">
                  <div className="w-full max-w-sm md:max-w-md lg:max-w-lg h-56 md:h-64 lg:h-72 rounded-3xl bg-[#020617] border border-gray-800 shadow-lg flex items-center justify-center relative overflow-hidden hover:scale-105 transition duration-300">

                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl"></div>

                    <Icon
                      size={120}
                      className="text-blue-400 md:w-[80px] md:h-[80px] relative z-10"
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Page;