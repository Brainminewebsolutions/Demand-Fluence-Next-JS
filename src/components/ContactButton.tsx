"use client";

import React from "react";

interface ContactButtonProps {
  label: string;
  className?: string;
}

export default function ContactButton({ label, className = "" }: ContactButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-modal"))}
      className={className}
    >
      {label}
    </button>
  );
}
