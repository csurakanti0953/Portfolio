"use client";

import React, { useEffect, useRef, useState, cloneElement, isValidElement } from "react";
import { useScroll, MotionValue } from "framer-motion";

interface ScrollyCanvasProps {
  children?: React.ReactNode;
}

export default function ScrollyCanvas({ children }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 120;

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, '0');
      img.src = `/sequence/frame_${frameNum}_delay-0.066s.png`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          // Draw the first frame immediately when it loads
          drawFrame(img);
        }
      };
      loadedImages.push(img);
    }
    
    setImages(loadedImages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawFrame = (img: HTMLImageElement) => {
    if (!canvasRef.current || !img) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Simulate object-fit: cover
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let w, h, x, y;

    if (canvasRatio > imgRatio) {
      w = canvas.width;
      h = canvas.width / imgRatio;
      x = 0;
      y = (canvas.height - h) / 2;
    } else {
      h = canvas.height;
      w = canvas.height * imgRatio;
      x = (canvas.width - w) / 2;
      y = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, w, h);
  };

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      
      // Redraw current frame
      const currentScroll = scrollYProgress.get();
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(currentScroll * frameCount)
      );
      if (images[frameIndex]) {
        drawFrame(images[frameIndex]);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Set initial size

    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (images.length === 0) return;
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(latest * (frameCount - 1))
      );
      requestAnimationFrame(() => {
        if (images[frameIndex]) {
          drawFrame(images[frameIndex]);
        }
      });
    });
  }, [images, scrollYProgress]);

  // Clone children to inject scrollYProgress
  const childrenWithProps = React.Children.map(children, child => {
    if (isValidElement(child)) {
      return cloneElement(child as React.ReactElement<{ progress?: MotionValue<number> }>, { progress: scrollYProgress });
    }
    return child;
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-zinc-950">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Overlay is rendered here */}
        {childrenWithProps}
      </div>
    </div>
  );
}
