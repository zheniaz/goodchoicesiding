import { FiFacebook, FiLinkedin, FiYoutube, FiInstagram } from "react-icons/fi";
import { FaYelp } from "react-icons/fa6";
import Video from "../assets/IMG_9365.MOV";
import DanHorse from "../assets/Danik_Horse.mp4";
import DanWedding from "../assets/Danik_Wedding.jpg";
import BGPicture1 from "../assets/landing_bg_1.jpg";

const Landing = () => {
	return (
		<div
			id="home"
			className="h-screen w-full flex justify-center items-center">
			{/* Bg Picture */}
			<video
				src={Video}
				autoPlay
				loop
				muted
				className="absolute h-full w-full top-0 object-cover z-[-1]"></video>
			{/* <img
                src={DanWedding} 
                className="absolute h-full w-full top-0 object-cover z-[-1] filter brightness-80 saturate-5 opacity-80"
            /> */}
			{/* <img
                src={BGPicture1} 
                className="absolute h-full w-full top-0 object-cover z-[-1] filter brightness-80 saturate-5 opacity-80"
            /> */}
			{/* Social Icons */}
			<div className="absolute left-3 flex flex-col gap-y-4 text-md text-gray-700">
				<a href="#">
					<FiFacebook />
				</a>
				<a href="#">
					<FiLinkedin />
				</a>
				<a href="#">
					<FiYoutube />
				</a>
				<a href="#">
					<FiInstagram />
				</a>
				<a href="#">
					<FaYelp />
				</a>
			</div>
			{/* Hero */}
			<div>
				<h1 className="flex flex-col items-center gap-y-4 text-shadow text-white">
					<span className="text-6xl flex items-center text-center font-medium uppercase  sm:text-4xl">
						Good Choice Siding LLC!
					</span>
					<span className="text-2xl flex items-center text-center font-normal sm:text-1xl">
						Creating Comprehensive Solutions
					</span>
					<span className="text-2xl flex items-center text-center font-normal">
						For your Home's Exterior
					</span>
					<button
						className="block mt-5 text-2xl font-normal px-10 py-3  cursor:pointer
                        bg-gray-700/60  hover:bg-gray-800 
                        hover:shadow">
						Call Us
					</button>
				</h1>
			</div>
		</div>
	);
};

export default Landing;
