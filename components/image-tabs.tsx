"use client";

import { Button } from "./ui/button";
import Image from "next/image";
import { useState } from "react";

export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState("application"); //application, vetting, manage 

  return (
    /* Hero Images with Tabs */
    <section className="border-t bg-amber-500 py-16" >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">

          {/* Tabs */}
          <div className="flex gap-2 justify-center mb-8">
            <Button variant={"ghost"} onClick={() => setActiveTab("application")} className={
              `rounded-lg 
        px-3 
        py-6 
        font-medium 
        transition-colors
        ${activeTab === "application" ? "bg-white" : "text-black"} `}>
              Organize Applications
            </Button>
            <Button variant={"ghost"} className="font-semibold text-lg py-6" onClick={() => setActiveTab("vetting")} className={
              `rounded-lg 
        px-3 
        py-6 
        font-medium 
        transition-colors
        ${activeTab === "vetting" ? "bg-white" : "text-black"} `}>
              Permits' Allocation

            </Button>
            <Button variant={"ghost"} className="font-semibold text-lg py-6" onClick={() => setActiveTab("manage")} className={
              `rounded-lg 
        px-3 
        py-6 
        font-medium 
        transition-colors
        ${activeTab === "manage" ? "bg-white" : "text-black"} `}>
              Manage Applications

            </Button>
          </div>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">

            {activeTab === "application" && (<Image
              src="/hero-images/hero1.png"
              alt="Organize Applications"
              width={1200}
              height={800}
            />)}

            {activeTab === "vetting" && (<Image
              src="/hero-images/hero2.png"
              alt="Organize Applications"
              width={1200}
              height={800}
            />)}

            {activeTab === "manage" && (<Image
              src="/hero-images/hero3.png"
              alt="Organize Applications"
              width={1200}
              height={800}
            />)}
          </div>
        </div>
      </div>
    </section >
  );
}