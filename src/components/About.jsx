import aboutPic from "../assets/about.jpg";
import CV from "../assets/nick-cv.pdf";
import { FiFileText } from "react-icons/fi";

const About = () => {
	return (
		<div
			id="about"
			className="flex justify-around gap-x-5 py-20 md:flex-col md:items-center md:gap-y-10">
			{/* Designer Image */}
			<img
				src={aboutPic}
				alt="Designer"
				className="w-[300px] rounded-md sm:w-[270px]"
			/>
			{/* About me text */}
			<div className="w-1/2 flex flex-col justify-between md:gap-y-8">
				<div>
					<h2 className="text-2xl font-bold uppercase mb-3">
						Construction
					</h2>
					<p className="text-xs leading-5 first-letter:ml-3">
						Hello, my name is Alex, I am a building constructor/
					</p>
				</div>
				{/* Download CV */}
				<a
					href={CV}
					download=""
					className="w-[160px] h-[30px] bg-slate-300 flex justify-around items-center rounded-sm
                        text-sm">
					<span>Download CV</span>
					<FiFileText />
				</a>
				{/* Info */}
				<div className="flex justify-between text-sm sm:flex-col sm:gap-y-3">
					<ul className="font-semibold uppercase">
						<li>Name:</li>
					</ul>
					<ul>
						<li>Alex Balandin:</li>
					</ul>
					<ul className="font-semibold uppercase">
						<li>Email:</li>
						<li>Address:</li>
					</ul>
					<ul>
						<li>alexb@buildingoptimalsolution</li>
						<li>Spoken WA</li>
					</ul>
				</div>
			</div>
		</div>
	);
};

export default About;
