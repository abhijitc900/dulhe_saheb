import React from "react";
import Link from "next/link";
import { Home, ShoppingBag, ArrowLeft, Search, Heart } from "lucide-react";

const PageNotFound = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[rgb(50,36,43)] px-4 py-12">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full border-2 border-[rgb(225,162,106)]"></div>
        <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full border-2 border-[rgb(225,162,106)]"></div>
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[rgb(225,162,106)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl text-center">
        {/* Decorative Line */}

        {/* Error Code */}
        <div className="relative mb-6 inline-block">
          <h1 className="text-8xl font-bold tracking-wider text-[rgb(225,162,106)] md:text-9xl">
            404
          </h1>
          <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[rgb(225,162,106)] to-transparent"></div>
        </div>

        {/* Description */}
        <p className="mx-auto mb-1 max-w-md text-base text-gray-300 md:text-lg">
          The page you're looking for is not here
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[rgb(225,162,106)] px-8 py-3.5 font-semibold text-[rgb(50,36,43)] shadow-lg shadow-[rgb(225,162,106)]/25 transition-all duration-300 hover:scale-105 hover:bg-[rgb(225,162,106)]/90"
          >
            <Home className="h-5 w-5" />
            Return Home
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[rgb(225,162,106)] px-8 py-3.5 font-semibold text-[rgb(225,162,106)] transition-all duration-300 hover:scale-105 hover:bg-[rgb(225,162,106)] hover:text-[rgb(50,36,43)]"
          >
            <ShoppingBag className="h-5 w-5" />
            Shop Collection
          </Link>
        </div>

        {/* Navigation */}
      </div>
    </div>
  );
};

export default PageNotFound;
