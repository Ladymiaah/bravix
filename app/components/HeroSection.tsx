import { ChevronRightIcon, Lock, LockKeyhole, Mail, Search,  Stars,  StoreIcon, Zap } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section>
    <div className="flex flex-col md:flex-row mt-14 md:mt-20 items-center  font-sans dark:bg-black">
        {/* text section */}
        <div className="w-full md:w-1/2 px-5 md:px-16">
            <button className="flex items-center gap-2 mb-5 border border-[#f3f3f1] shadow-lg rounded-full py-1 px-3 mb-4 ">
                <span className="bg-[#221d19] text-[#d7d3ce] rounded-full flex items-center gap-1 py-1 px-2">
                    <Stars size={12} className=" text-white"/>
                    <p className="text-xs">New</p>
                </span>
                <p className="text-sm">Custom Commission Plans</p>
                <ChevronRightIcon size={16} />
            </button>
            <h1 className="text-3xl md:text-5xl font-bold mb-2 leading-tight text-[#111111]">
                Transform Your <br/> B2B Business <br/> with AI
            </h1>
            <p className="text-[#565e68] text- ">Automatucally create product listings, optimize SEO, and <br className="hidden md:block"/> 
            manage multi-store operations.All in one smart plaatform.</p>

            <div className="mt-8 flex gap-4">
                <button className="bg-[#ff6731] text-[#f8ccba] py-2 px-4 rounded-full">Try for Free</button>
                <button className="border border-[#f1efec] font-semibold text-[#333333] py-2 px-4 rounded-full ">See Demo</button>
            </div>
        </div>
        {/* image section */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 px-5">
            <img src="/hero-img.png" alt="Hero Image" className="w-full h-auto"/>
        </div>
    </div>
    <div className="px-5 md:px-10 mt-5">
         <img src="/brand-img.png" alt="Brand Image" className="w-full h-auto "/>
    </div>
    
    <div className="bg-[#15110d] ">
        <span className="flex justify-center items-center text-center pt-10 gap-4  ">
            <Zap size={16} className="text-[#ff6731]"/>
            <h1 className="text-[#d87850] text-sm ">PAIN POINT</h1>
        </span>
        <h1 className="text-2xl md:text-4xl text-[#faf8f6] text-center pt-4 ">B2B Operations Are Slower <br/> 
        Than They Should Be</h1>
        <div className="flex flex-col md:flex-row items-center mt-5 py-5 md:py-16 ">
            {/* image section */}
            <div className="w-full md:w-1/2 px-5 md:px-16">
                <Image src="/img1.png" alt="work Image" width={300} height={100} className="w-full h-auto"/>
            </div>
            {/* text section */}
            <div className="w-full md:w-1/2 px-5 md:px-16">
                <div className="flex gap-2 bg-[#241b15] border-l-2 border-[#7a391b] p-4 text-[#e2ddda]  ">
                    <Mail size={16} fontWeight={10} className="text-[#ff6731] mb-4"/>
                    <span>
                        <h1 className=" text-[#cfcbc6]  ">Manual product description creation eats up hours</h1>
                    <p className="pt-2 text-sm text-[#b1aca8] ">Writing and updating product details is time-consuming. 
                        Our <br className="hidden md:block" /> AI generates polished, ready-to-use descriptions instantly.</p>
                    </span>         
                </div>
                <div className="flex items-center gap-2  mt-6 md:mt-12 border-b border-[#32302e] mb-4 ">
                    <StoreIcon size={16} className="text-[#9ea2ad] mb-8 "/>
                    <h1 className="text-[#cfcbc6] mb-8 ">Multi-store management is confusing</h1>
                </div>
                <div className="flex items-center gap-2 mt-6  md:mt-12">
                    <Search size={16} className="text-[#9ea2ad]"/>
                    <h1 className="text-[#cfcbc6]">SEO optimization requires extra resources</h1>
                </div>
            </div>
        </div>
    </div>

    <div className="mt-10 md:mt-15 px-5 md:px-16">
        <div className="flex items-center gap-4 text-semibold">
            <LockKeyhole size={16} className="text-[#ff6731] "/>
            <h1 className="text-[#d87850] font-semibold text-sm">HOW IT WORKS</h1>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold mt-3">AI-Powered Platform to <br/> Simplify Your B2B Workflow</h1>
        <p className="text-[#5c5754] text-sm mt-2 ">Our AI platform helps you save time, reduce errors and grow faster</p>

        <Image src="/img2.png" alt="How it works" width={1300} height={400} className="mt-6 md:mt-10 mx-auto"/>
    </div>

        <div className="bg-[#f9fbfc] mt-5 y-5 md:py-15 px-5 md:px-16">
        <div className="flex items-center justify-center p gap-4 text-semibold">
            <LockKeyhole size={16} className="text-[#ff6731] "/>
            <h1 className="text-[#d87850] font-semibold text-sm">KEY FEATURES</h1>
        </div>
        <h1 className="text-2xl md:text-3xl text-center font-semibold mt-3">Everything You Need in One Platform</h1>

        <Image src="/img3.png" alt="How it works" width={1300} height={400} className="mt-6 md:mt-10 mx-auto"/>
    </div>

     <div className="mt-5 y-5 md:py-15 px-5 md:px-16">
        <div className="flex items-center justify-center p gap-4 text-semibold">
           <Image src="/icon1.png" alt="Value Proposition" width={16} height={16} className="text-[#ff6731] "/>
            <h1 className="text-[#d87850] font-semibold text-sm">VALUE PREPOSITION</h1>
        </div>
        <h1 className="text-2xl md:text-3xl text-center font-semibold mt-3">Why Businesses Choose Us</h1>

        <Image src="/img4.png" alt="How it works" width={1300} height={400} className="mt-6 md:mt-10 mx-auto"/>
    </div>

    <div className="py-5 md:py-15 px-5 md:px-16">
        <div className="flex items-center justify-center p gap-4 text-semibold">
           <Image src="/icon2.png" alt="Value Proposition" width={16} height={16} className="text-[#ff6731] "/>
            <h1 className="text-[#d87850] font-semibold text-sm">IMPACT</h1>
        </div>
        <h1 className="text-2xl md:text-3xl text-center font-semibold mt-3">B2B Made Simple <br/> Growth Made Inevitable</h1>
    </div>  
        <Image src="/img5.png" alt="How it works" width={1300} height={400} className="mt-6 md:mt-10 mx-auto"/>
        <Image src="/img6.png" alt="How it works" width={1300} height={400} className="mt-6 md:mt-10 mx-auto"/>
    </section>
  );
}