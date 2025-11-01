import data from "../data/skills.json";
import Figma from "../assets/skills/figma.png";
import Photoshop from "../assets/skills/photoshop.png";
import AdobeIllustrator from "../assets/skills/adobeIllustrator.png";
import AdobeXD from "../assets/skills/adobeXd.png"; 
import Sketch from "../assets/skills/sketch.png"; 
import Tailwind from "../assets/skills/tailwind.png"; 
import JavaScript from "../assets/skills/javascript.png"; 
import ReactJS from "../assets/skills/react.png";

const Portfolio = () => {
    const images = [
        Figma, 
        Photoshop, 
        AdobeIllustrator, 
        AdobeXD,
        Sketch, 
        Tailwind, 
        JavaScript,
        ReactJS
    ];

    return (
        <div id="portfolio" className="my-12 px-12">
            {/* Text for skills */}
            <div className="flex flex-col gap-y-2 mb-5 md:items-center">
                <h1 className="text-2xl font-semibold uppercase">Skills</h1>
                <p className="text-xl text-gray-600">What we can do</p>
            </div>
            {/* Skill-set */}
            <div className="flex flex-wrap justify-between gap-5 md:justify-center">
                {data.map((tech, i) => {
                    return (
                        <div key={tech.id} className="bg-slate-200 w-[180px] aspect-square flex flex-col 
                            justify-center items-center gap-y-3 rounded-md shadow-sm hover:shadow-md transition-shadow">
                            <img src={images[i]} alt={tech.name} width={60} />
                            <h3 className="text-[14px] tracking-wider">{tech.name}</h3>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Portfolio