"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { apiCall } from "@/utils/callApi";
import AppLoader from "@/components/ui-elements/AppLoader";
import SkeletonLoader from "@/components/frontend-pages/home/SkeletonLoader";
import Newsletter from "@/components/frontend-pages/home/Newsletter";


// CMS content has relative image paths like "images/about-img-1.webp".
// Make them root-relative so they work from /about-us.
const fixImagePaths = (html: string) =>
  html.replace(/src="(?!https?:|\/|data:)([^"]+)"/g, 'src="/$1"');

// Puts the CMS featured_image into the first <img> tag inside the content.
// If featured_image is empty, the original src is left as it is.
const injectFeaturedImage = (html: string, image?: string) => {
  if (!image) return html;
  return html.replace(
    /(<img\b[^>]*?\ssrc=")[^"]*(")/i,
    (_match, start, end) => `${start}${image}${end}`,
  );
};

// Styles for the raw CMS HTML (Tailwind resets p, ul, h3, etc.)
const cmsStyles = [
  "text-gray-600 leading-relaxed",
  "[&_p]:mb-4",
  "[&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-800",
  "[&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-gray-800",
  "[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6",
  "[&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6",
  "[&_strong]:font-semibold [&_strong]:text-gray-800",
  "[&_a]:text-primary [&_a]:underline",
  "[&_img]:my-6 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-xl",
].join(" ");

export default function AboutUsPage() {
  const [cmsPage, setCmsPage] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [dataLoading, setDataLoading] = useState<boolean>(true);

  useEffect(() => {
    const init = async () => {
      setDataLoading(true);
      try {
        // About page content (CMS)
        const cmsRes: any = await apiCall<any>(
          "/api/cms?page=1&limit=10&sort=createdAt&order=desc",
        );
        if (cmsRes.status == 200) {
          const pages = cmsRes.data?.data || [];
          const about = pages.find(
            (p: any) => p.slug === "about" && p.status,
          );
          setCmsPage(about || null);
        }

        // Categories
        const catRes: any = await apiCall<any>(
          "/api/categories?page=1&limit=20&level=1&sort=createdAt&order=desc",
        );
        if (catRes.status == 200) {
          setCategories(catRes.data?.data || []);
        }

        // General settings (for newsletter)
        const raw_settings = localStorage.getItem("general-settings");
        if (!raw_settings) {
          const settingsRes: any = await apiCall<any>("/api/general-settings");
          if (settingsRes.status == 200) {
            setSettings(settingsRes.data?.data);
          }
        } else {
          setSettings(JSON.parse(raw_settings));
        }
      } catch (error: any) {
        console.error("Error fetching", error);
      } finally {
        setDataLoading(false);
      }
    };

    init();
  }, []);

  return (
    <div className="min-h-screen">
      <AppLoader loading={dataLoading} />

      {/* Breadcrumb */}
      <section className="breadcrumbcontainer">
        <div className="container px-3">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link href="/">Home</Link>
            </li>
            <li className="breadcrumb-item active">About Us</li>
          </ol>
        </div>
      </section>

      {/* About content (from CMS) */}
      <section className="staticpagecontainer py-10 md:py-14">
        <div className="container px-3">
          <div className="">
            <h1 className="mb-6 text-center text-3xl font-bold text-gray-800 md:text-4xl">
              About Us
            </h1>

            {dataLoading ? (
              <SkeletonLoader />
            ) : (
              <>
                {cmsPage?.content ? (
                  <div
                    className={cmsStyles}
                    dangerouslySetInnerHTML={{
                      __html: fixImagePaths(
                        injectFeaturedImage(
                          cmsPage.content,
                          cmsPage.featured_image,
                        ),
                      ),
                    }}
                  />
                ) : (
                  <p className="py-12 text-center text-gray-500">
                    About us content is not available right now.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Categories (from categories API) */}
     

      {dataLoading ? (
        <SkeletonLoader type="banner" />
      ) : (
        <Newsletter settings={settings} />
      )}
    </div>
  );
}