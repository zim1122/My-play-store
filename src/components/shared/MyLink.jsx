"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const MyLink = ({ href, children }) => {
    const pathname =usePathname();
    console.log(pathname,"pathname");
    console.log(href,"href");
  return (
    <Link href={href} className={`pb-2 font-semibold ${pathname===href ? "border-b-2 border-purple-500" : ""}`}>
      {children}
    </Link>
  );
};

export default MyLink;