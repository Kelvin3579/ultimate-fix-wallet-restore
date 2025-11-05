"use client"
import ConnectToServer from "@/components/ConnectToServer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import React from "react";

const ConnectPage = () => {
  return (
    <>
     <Header/>
      <ConnectToServer />
   <Footer/>
    </>
  );
};

export default ConnectPage;
