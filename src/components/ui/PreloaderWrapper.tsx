"use client";

import React, { useState } from "react";
import Preloader from "./Preloader";

export default function PreloaderWrapper() {
  const [isLoaded, setIsLoaded] = useState(false);

  if (isLoaded) return null;

  return <Preloader onComplete={() => setIsLoaded(true)} />;
}
