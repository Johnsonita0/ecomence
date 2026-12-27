import React from "react";
import { ArrowRight } from "lucide-react";

function StoryNote() {
  return (
    <section className="story-section" id="story">
      <span className="eyebrow">A SMALL NOTE FROM US</span>
      <p>Getting dressed should feel like <em>you.</em></p>
      <a href="#collection">A little more about Wearwell <ArrowRight size={15} /></a>
    </section>
  );
}

export default StoryNote;
