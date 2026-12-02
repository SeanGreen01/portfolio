import type { Metadata } from "next";
import ContactEmail from "../contact-email";

export const metadata: Metadata = {
  title: "SG Dashboard (Kaizen) Privacy Policy | Sean Green",
  description: "Privacy policy for SG Dashboard, also known as Kaizen, developed by Sean Green.",
};

export default function BlogPage() {
  return (
    <>
      <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">Project Blog</p>
      <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">Progress Blog</h1>
      <p className="mt-5 text-sm text-neutral-400">
        Effective date: <time dateTime="2026-09-23">23 September 2026</time>
      </p>
      <article className="mt-10 space-y-10 text-base leading-8 text-neutral-300 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-white [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_p+p]:mt-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        <section aria-label="Introduction">
          <h5>
            Introduction
            
          </h5>
          <p>This is a brief introduction of myself and an explaination as to why I began this blog.</p>
          <p>At the time of writing this post, I am recently graduated from a degree in Computer Science with a previous degree in Electrical and Mechanical Engineering.</p>
          <p>I am also the owner and operator of a specialty coffee shop operating across 2 sites in Glasgow.</p>
        </section>

        <section>
          <h2>Why I started this blog?</h2>
          <p>In my daily life, like anyone, I often face problems. These problems could be anything from my alarm clock being too unpleasant to wake up to or my back hurting because of how I sleep.</p>
          <p>It could be a problem I am having with running a small business, or a problem with how my day was disorganised.</p>
          <p>As well as problems, there are often things I would just like to improve for the sake of making my life easier.</p>
          <p>Now, if you have a problem and would like to find a solution, there is often already one out there. Whether that be an app to help you manage your business or a beautiful alarm clock that awakens you to classical music while pouring you a fresh cup of coffee.</p>
          <p>There will often already exista a solution to the problem you have, but at what cost?</p>
          <p>Well, for the coffee machine alarm clock, it will be around £450</p>
          <p>As nice as that sounds, I am not sure I can condone spending that much money on an alarm clock. However, I am more than happy to commit countless hours and an undisclosed amount of capital on making my own.</p>
          <p>And that is what this blog is for.</p>
          <p>Simply to keep track of any of my projects, big or small and to showcase all my results - good and bad.</p>
          <p>So, without further ado...</p>

          <h3>Account information</h3>
          
        </section>

      </article>
    </>
  );
}
