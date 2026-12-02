"use client";

import Image from "next/image";
import Script from "next/script";

export default function FishingBookerWidget({ uniqueId = 700 }: { uniqueId?: number }) {
  const containerId = `fbkr-widget-${uniqueId}`;
  const scriptId = `fishingbooker-widget-${uniqueId}`;

  return (
    <div className="flex justify-center">
      <div id={containerId} className="w-full">
        <a href="https://fishingbooker.com" target="_blank" rel="noopener noreferrer">
          <Image
            src="https://static.fishingbooker.com/public/img/widgets/fishingbooker-logo-dark.svg"
            alt="FishingBooker"
            width={140}
            height={32}
            unoptimized
            className="h-8 w-auto"
          />
        </a>
      </div>
      <Script
        id={scriptId}
        src={`https://fishingbooker.com/widget/get?charterId=17292&widget=recommendation&unique=${uniqueId}&shadow=true`}
        strategy="afterInteractive"
      />
    </div>
  );
}
