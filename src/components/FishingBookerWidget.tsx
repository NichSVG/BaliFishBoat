"use client";

import Image from "next/image";
import Script from "next/script";

export default function FishingBookerWidget() {
  return (
    <div className="flex justify-center">
      <div id="fbkr-widget-700" className="w-full">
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
        id="fishingbooker-widget-700"
        src="https://fishingbooker.com/widget/get?charterId=17292&widget=recommendation&unique=700&shadow=true"
        strategy="afterInteractive"
      />
    </div>
  );
}
