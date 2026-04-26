import React from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";

function HeroSection() {
  return (
    <div className="text-center">
      <div className="flex flex-col gap-5 my-10">
        <span className="py-2 text-[#f83002] font-large">
          No. 1 Job Hunt Website
        </span>
        <h1 className="text-5xl font-bold">
          Search, Apply & <br /> Get Your 
          <span className="text-[#6a38c2]"> Dream Jobs</span>
        </h1>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores
          recusandae reprehenderit mollitia et architecto eos error nesciunt
          totam, repudiandae non, dolor
        </p>
        <div className="flex w-[40%] shadow-lg border border-gray-100 dark:border-gray-800 pl-3 rounded-full items-center gap-4 mx-auto">
          <input
            type="text"
            name=""
            id=""
            placeholder="Find your dream jobs"
            className="outline-none border-none w-full mx-auto"
          />
          <Button className=" rounded-r-full bg-[#6a38c2] hover:bg-[#5b30a6]">
            <Search className="h-5 w-5"/>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
