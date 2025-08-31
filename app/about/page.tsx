import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Name of Company",
  description: "about, company, tech, saas, development, mission, ai",
  twitter: {
    card: "summary_large_image",
    title: "About Us | Twitter",
  },
};

export default function About() {
    console.log("Hey is this in the server or client?")
    return <div>About Page</div>
}