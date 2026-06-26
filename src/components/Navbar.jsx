import { useState } from "react";

export default function Navbar() {

  const [open,setOpen]=useState(false);

  const links=[
    "Features",
    "Pricing",
    "Testimonials",
    "Contact"
  ];

  return(

<header className="fixed top-0 left-0 w-full z-50">

<div className="max-w-7xl mx-auto px-6">

<div className="glass rounded-full mt-5 h-16 flex items-center justify-between px-8">

<div className="flex items-center gap-3">

<div className="w-10 h-10 rounded-full bg-[#FFC801] text-[#172B36] font-bold flex items-center justify-center">

AI

</div>

<div>

<h2 className="text-lg font-bold">

NEXUS AI

</h2>

</div>

</div>

<nav className="hidden lg:flex gap-10">

{

links.map(link=>

<a
key={link}
href={`#${link.toLowerCase()}`}
className="hover:text-[#FFC801] duration-300"
>

{link}

</a>

)

}

</nav>

<div className="hidden lg:block">

<button className="bg-[#FFC801] text-[#172B36] font-semibold px-6 py-3 rounded-full hover:scale-105 duration-300">

Get Started

</button>

</div>

<button

onClick={()=>setOpen(!open)}

className="lg:hidden text-3xl"

>

☰

</button>

</div>

{

open&&(

<div className="glass rounded-3xl mt-3 p-6 lg:hidden">

{

links.map(link=>

<a

key={link}

href={`#${link.toLowerCase()}`}

className="block py-3"

>

{link}

</a>

)

}

<button className="bg-[#FFC801] text-[#172B36] mt-4 w-full py-3 rounded-full font-semibold">

Get Started

</button>

</div>

)

}

</div>

</header>

);

}