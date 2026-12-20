"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { IoCheckmark, IoCopyOutline } from "react-icons/io5";

// Copies the address and confirms it on the button itself
export default function CopyEmail({ email, className }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn’t copy. Select the address instead.");
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? (
        <IoCheckmark aria-hidden="true" className="text-lg" />
      ) : (
        <IoCopyOutline aria-hidden="true" className="text-lg" />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
