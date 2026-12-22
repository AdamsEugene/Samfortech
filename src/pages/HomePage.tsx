import { Hero } from "../landing/Hero";
import { Walk } from "../landing/Walk";
import { Joined, Survey, Voices, Work } from "../landing/Sections";
import "../landing/landing.css";

export const HomePage = () => (
  <div className="sf">
    <Hero />
    <Walk />
    <Joined />
    <Work />
    <Voices />
    <Survey />
  </div>
);
