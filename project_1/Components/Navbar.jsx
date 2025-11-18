import React, { useRef, useState } from 'react'
import { socials } from '../src/constants'
import gsap from "gsap"
import { useGSAP } from '@gsap/react'

const Navbar = () => {
    const navRef = useRef(null)
    const linkRef = useRef([])
    const contactRef = useRef(null)
    const topLineRef = useRef(null)
    const bottomLineRef = useRef(null)
    const tl = useRef(null)
    const iconTimeLine = useRef(null)
    const [isOpen, setIsOpen] = useState(false)

    useGSAP(()=>{
        gsap.set(navRef.current, {xPercent:100});
        gsap.set([linkRef.current, contactRef.current],{
            autoAlpha:0,
            x:-20,
        });
        tl.current = gsap.timeline({paused:true}).to(navRef.current,{
            xPercent:0,
            duration:1,
            ease:"power3.out",
        }).to(linkRef.current,{
            autoAlpha:1,
            x:0,
            stagger:0.1,
            duration:0.5,
            ease:"power2.out"
        },"<").to(contactRef.current,{
            autoAlpha:1,
            x:0,
            duration:0.5,
            ease:"power2.out"
        },"<+0.2")

iconTimeLine.current = gsap.timeline({ paused: true })
  .to(topLineRef.current, {
    rotate: 45,
    y: 4,
    duration: 0.3,
    ease: "power2.inOut",
  })
  .to(bottomLineRef.current, {
    rotate: -45,
    y: -4,
    duration: 0.3,
    ease: "power2.inOut",
  }, "<");

    },[])

    const toggleMenu = () => {
        if(isOpen){
            tl.current.reverse();
            iconTimeLine.current.reverse();
        }
        else{
            tl.current.play();
            iconTimeLine.current.play();
            
        }
        setIsOpen(!isOpen)
    }

  return (
    <>
    <nav ref={navRef} className='fixed z-50 flex flex-col justify-between 
    w-full h-full px-10 uppercase bg-black text-white/80 py-28 gap-y-10 md:left-1/2
    '>
        <div className='flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl '>
            {["home","services","about", "work","contect"].map((section,index)=>(
                <div key={index} ref={(el) => (linkRef.current[index] =el)}>
                    <a href="" className='transition-all duration-300 cursor-pointer hover:text-white '>{section}</a>
                </div>
            ))}
        </div>
        <div ref={contactRef} className='flex flex-col flex-warp justify-between gap-8 md:flex-row'>
            <div className='font-light '>
                <p className='tracking-wider text-white/50'>E-mail</p>
                <p className='text-xl tracking-widest lowercase text-pretty'>JonDoe@gmail.com</p>
            </div>
             <div className='font-light '>
                <p className='tracking-wider text-white/50'>Social media</p>
                <div className='flex flex-col flex-wrap md:flex-row gap-x-2'>
                    {socials.map((socials,index)=>(
                        <a key={index} className='text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300  '>{"{ "}{socials.name}{" }"}</a>
                    ))}
                </div>
            </div>
        </div>
    </nav>
<div
  onClick={toggleMenu}
  className="fixed z-50 flex flex-col items-center justify-center gap-2 
  transition-all duration-300 bg-black rounded-full cursor-pointer
  w-14 h-14 md:w-20 md:h-20 top-4 right-10"
>
  <span
    ref={topLineRef}
    className="block w-8 h-0.5 bg-white rounded-full origin-center"
  ></span>
  <span
    ref={bottomLineRef}
    className="block w-8 h-0.5 bg-white rounded-full origin-center"
  ></span>
</div>
    </>
  )
}

export default Navbar