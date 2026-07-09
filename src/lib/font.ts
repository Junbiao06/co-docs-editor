import {
  Geist,
  Geist_Mono,
  Outfit,
  Playwrite_NZ_Basic,
} from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const playwriteNZBasic = Playwrite_NZ_Basic({
  variable: "--font-playwrite-nz-basic",
});

export const variables = [
  geistSans.variable,
  geistMono.variable,
  outfit.variable,
  playwriteNZBasic.variable,
].join(" ");
