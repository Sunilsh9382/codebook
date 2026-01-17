import React from "react";
import { Hero } from "./components/Hero";
import { Featured } from "./components/Featured";
import { Testimonial } from "./components/Testimonial";
import { Faq } from "./components/Faq";

export const HomePage =() =>{
    return(
        <main>
            <Hero/>
            <Featured/>
            <Testimonial/>
            <Faq/>
        </main>
    )
}