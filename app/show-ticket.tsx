import React from "react";
import { useRouter } from "expo-router";
import UTSTicketUI from "./components/uts/UTSTicketUI.native";
import { mockRootProps } from "../ticketMockData";

export default function ShowTicketRoute() {
  const router = useRouter();

  const handleBack = () => router.back();
  const handleDownload = () => {
    console.log("Download ticket functionality");
  };
  const handleShare = () => {
    console.log("Share ticket functionality");
  };

  return (
    <UTSTicketUI
      ticket={mockRootProps.ticket}
      qrData={mockRootProps.qrData}
      onBack={handleBack}
      onDownload={handleDownload}
      onShare={handleShare}
    />
  );
}