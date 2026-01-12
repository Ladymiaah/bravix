import { Linkedin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
<footer className="bg-[#15110d] text-[#c4c0be]">
    <div className=" px-8 py-6 md:px-12 md:pt-16">
        <div className="md:flex md:justify-between mb-10 md:mb-30">

            {/* Footer logo & title */}
          <div className=" flex items-center gap-3 mb-6 md:mb-0">
                  <Image src="/logo1.png" alt="How it works" width={40} height={40}/>
                  <span className="text-heading  text-2xl md:text-4xl text-[#f5f4f2] font-semibold whitespace-nowrap">bravix</span>        
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-5">
              <div>
                  <h2 className="mb-6 text-sm text-[#76767a] font-semibold text-sm">Company</h2>
                  <ul className="text-sm">
                      <li className="mb-4"> About us </li>
                      <li className="mb-4"> Careers </li>
                      <li className="mb-4"> Blog </li>
                      <li className="mb-4"> Contacts </li>
                      
                  </ul>
              </div>
              <div>
                  <h2 className="mb-6 text-sm text-[#5f6266] font-semibold text-sm">Sales</h2>
                 <ul className="text-sm ">
                      <li className="mb-4">AI Automation </li>
                      <li className="mb-4"> B2B Marketplace </li>
                      <li className="mb-4"> Multi-Store Management </li>
                      
                  </ul>
              </div>
               <div>
                  <h2 className="mb-6 text-sm text-[#5f6266] font-semibold text-sm">Industries</h2>
                 <ul className="text-sm ">
                      <li className="mb-4">Wholesale </li>
                      <li className="mb-4"> Manufacturing </li>
                      <li className="mb-4"> Distribution </li>
                      
                  </ul>
              </div>

               <div>
                  <h2 className="mb-6 text-sm text-[#5f6266] font-semibold text-sm">Trust & Security</h2>
                 <ul className="text-sm ">
                      <li className="mb-4">Compliance </li>
                      <li className="mb-4"> Data Protection </li>
                      <li className="mb-4"> Certifications </li>
                      
                  </ul>
              </div>

               <div>
                  <h2 className="mb-6 text-sm text-[#5f6266] text-sm font-semibold ">Legal</h2>
                 <ul className="text-sm ">
                      <li className="mb-4">Privacy Policy </li>
                      <li className="mb-4"> Terms of Service </li>
                      <li className="mb-4"> Data & security </li>
                      <li className="mb-4"> Cookie Policy </li>
                      
                  </ul>
              </div>
          </div>
      </div>
    
      <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-xs text-body sm:text-center">copyright © 2025 Bravix Inc. All Rights Reserved.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            <a href="#" className="text-body hover:text-heading">
                <Linkedin size={20}/>
                <span className="sr-only">Linkedin</span>
            </a>
           
            <a href="#" className="text-body hover:text-heading ms-5">
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z"/></svg>
            <span className="sr-only">Twitter page</span>
            </a>
           
           <a href="#" className="text-body hover:text-heading">
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clip-rule="evenodd"/></svg>
                <span className="sr-only">Facebook page</span>
            </a>
          </div>
      </div>
    </div>
</footer>
  );
};
