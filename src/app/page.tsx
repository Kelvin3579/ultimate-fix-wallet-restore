"use client"

import BuyCrypto from "@/components/BuyCrypto";
import ConnectToServer from "@/components/ConnectToServer";
import Dapps from "@/components/Dapps";
import Exchange from "@/components/Exchange";
import Features from "@/components/Feature";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Secure from "@/components/Secure";
import { NextPage } from "next";

const Home: NextPage = () => (
  <div className="font-sans">
    <Header />
    <Hero />
    <Features />
    <BuyCrypto />
    <Exchange />
    <Secure />
    <Dapps />
    <Footer />
  </div>
);

export default Home;
