"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

// components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import PathDrawing from "@/components/NamePathDraw";
import OutlinePathDraw from "@/components/OutlinePathDraw";

const Home = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check if window width is xl breakpoint (1280px for Tailwind)
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1280);
    };

    // Check on mount
    checkScreenSize();

    // Add event listener for window resize
    window.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <section className="h-full">
      <div className="container mx-auto h-full relative">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none relative">
            {isDesktop && <OutlinePathDraw />}
            <span className="text-xl">Sofware Engineer</span>
            <PathDrawing />
            {/* button and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a href="/assets/Resume.pdf" download="Noah_Fuery_CV.pdf">
                <Button
                  variant="outline"
                  size="lg"
                  className="uppercase flex items-center gaps-2"
                >
                  <span>Download CV </span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>
              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      {/* <Stats /> */}
    </section>
  );
};

export default Home;