import React, { useState, useEffect } from "react";
import { IoIosMail, IoIosOptions, IoLogoTwitter, IoMdHome } from "react-icons/io";
import { IoMenu } from "react-icons/io5";
import { FaPhone, FaUserPlus, FaTools, FaStar, FaUser, FaEnvelope, FaFacebook, FaAward } from "react-icons/fa";
import { BsFillQuestionOctagonFill, BsChatQuoteFill } from "react-icons/bs";
import { FaAngleDoubleDown } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { LuBlocks } from "react-icons/lu";
import { FaLaptopHouse, FaClipboardList, FaUsers } from "react-icons/fa";
import { BiMessageDetail } from "react-icons/bi";
import { FaSquareFacebook } from "react-icons/fa6";
import { CiEdit } from "react-icons/ci";
import { RiUserStarFill } from "react-icons/ri";
import data from "./data/data.json";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "./features/data/dataSlice";
const iconMap = {
  MdOutlineDesignServices,
  LuBlocks,
  FaLaptopHouse,
  FaUsers,
  FaClipboardList,
  FaAward,
  RiUserStarFill,
  IoMdHome,
  BsFillQuestionOctagonFill,
  FaTools,
  FaUserPlus,
  FaPhone
};


const Home = () => {
    const [openMenu, setOpenMenu]= useState(false);
    const dispatch = useDispatch();
    const {
  services,
  blogs,
  team,
  portfolio,
  testimonials,
  stats,
  companies,
  menu,
  loading,
  error
} = useSelector((state) => state.data);


    useEffect(() => {
    dispatch(fetchData());
}, [dispatch]);
    
if (loading) {
  return <h2 className="text-center text-2xl">Loading...</h2>;
}

if (error) {
  return <h2 className="text-center text-red-500">{error}</h2>;
}

    
    return (
        <div className="p-5 md:p-10 text-gray-800">
            <div className="bg-purple-100 rounded-2xl p-5  mb-10 relative">
            <div className="container mx-auto">
                <div className="flex">
                    <p className="text-3xl font-bold pr-5 border-r border-purple-200 mr-5">
                     Agency
                    </p>
                    <div className="my-auto">
                        <button onClick={() => setOpenMenu(!openMenu)} className="lg:hidden">
                            <IoMenu />
                        </button>
                        <ul className="lg:flex hidden font-bold text-gray-600">
                            {menu.map((item)=>{
                                const Icon =iconMap[item.icon];
                                return(
                                    <li key={item.id} className="pr-5"><a className="flex items-center gap-2 px-3 py-2 border border-purple-100 hover:border-purple-300 rounded" href=""> {Icon && <Icon/>} {item.title}</a></li>
                       
                           ) })}
                        </ul>
                    </div>
                    
                        <p className="flex items-center ml-auto bg-red-500 text-white px-3 py-2 text-medium rounded font-bold"><span className="mr-2 hidden lg:block">Get a Quote</span> <BsChatQuoteFill/></p>

                </div>
               <div className={`${openMenu ? "block" : "hidden"} lg:hidden rounded-lg absolute top-15 left-0 w-[90%] opacity-100 bg-white shadow-lg rounded-b-2xl z-100 p-3`}>
                     <ul className="lg:hidden font-bold text-gray-600">
                        {menu.map((item)=>{
                            const Icon= iconMap[item.icon];
                            return(
                                <li key={item.id} className="mt-1"><a className="flex items-center gap-1  py-2" href=""> {Icon && <Icon/>} {item.title}</a></li>

                            )
                        })}
                        </ul>

                </div>
                <div className="flex py-12 lg:py-36">
                    <div className="w-full lg:w-1/2 lg:mr-5">
                    <h2 className="text-center lg:text-left text-3xl lg:text-6xl font-bold lg:font-semibold">World class design for your products.</h2>
                    <p className="text-center lg:text-left text-xl mt-4 lg:mt-8 text-gray-600">Lets bring life to your brand.</p>
                    <div className="flex mt-12 justify-center lg:justify-start">
                        <button className="mr-5 text-lg bg-purple-600 text-white px-3 py-2 rounded">Services</button>
                        <button className="mr-5 text-lg bg-red-600 text-white px-3 py-2 rounded">Contact Us</button>
                    </div>
                    </div>
                    <div className="w-1/2 hidden lg:flex">
                        <img className="rounded-xl" src="https://infinigeek.com/assets/5-Animation-Techniques-To-Boost-Your-Web-Design-1-min-scaled.jpeg" alt="a"/>
                    </div>
                </div>
                <div className="flex items-center justify-center font-semibold">
                    <FaAngleDoubleDown/> 
                    <span className="ml-2">Scroll Down</span>
                </div>
            </div>

        </div>
        <div className="bg-red-100 rounded-2xl p-5 mb-10">
            <div className="container mx-auto">
                <div className="py-16 lg:py-28">
                    <h2 className="text-center text-3xl lg:text-5xl font-bold">
                        Our Services
                    </h2>
                    <p className="w-full text-center mx-auto mt-5 text-lg">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                </div>
                <div className="flex flex-wrap pb-28 justify-center">
                  {services.map((item)=>{
                    const Icon= iconMap[item.icon];
                    return(
                         <div key={item.id} className="w-full xl:w-1/3 py-5 lg:p-5">
                    <div className="bg-white p-10 rounded-2xl shadow-lg">
                       {Icon &&( <Icon className="h-16 w-16 mb-12 text-blue-600"/>)} 
                        <h3 className="text-2xl font-bold text-gray-700">
                         {item.title}
                        </h3>
                        <p className="mt-3 text-xs">{item.description}</p>
                    </div>
                </div>
                    )
                  })}
                   
            </div>

        </div>
    </div>
    <div className="rounded-2xl p-5 mb-10">
        <div className="container mx-auto px-15 lg:px-28">
            <div className="bg-green-500 rounded-2xl p-10">
                <h2 className="font-bold text-3xl text-white text-center">Companies who trust on us</h2>
               <div className="flex flex-wrap mt-8 justify-center">
               {companies.map((item)=>(
                <div key={item.id} className="p-5 w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
                    <img src={item.logo} alt="" className="mx-auto max-h-12"/>
                </div>

               ))} 
               </div>
                
            </div>
        </div>
    </div>
    <div className="bg-red-100 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="py-16 lg:py-28">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Our Portfolio
                </h2>
                <p className="w-full text-center mx-auto mt-5 text-lg">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            </div>
            <div className="flex flex-wrap justify-center mb-24">
               {portfolio.map((item)=>(
                 <div key={item.id} className="w-full md:w-1/2 py-12 md:pt-24">
                    <div className="w-full md:11/12 lg:w-8/12 mx-auto">
                        <div className="bg-white rounded-3xl shadow-lg">
                            <img  className="w-full aspect-[4/3] object-cover rounded-t-3xl" src={item.image} alt="a"></img>
                            <div className="p-5">
                                <p>
                                    {item.categories.map((cat, index)=>(<span key={index} className="px-2 bg-green-100 rounded-3xl border border-green-200 py-1 text-green-600 mr-2 text-xs md:text-md">{cat}
                                        </span>))}
                                        
                                        </p>
                                <h3 className="mt-4 font-bold text-sm md:text-lg">{item.title}</h3>
                            </div>
                        </div>
                    </div>
                </div>

               )

               )} 
              
            
            </div>
            <div className="flex pb-24">
            <p className="mx-auto bg-purple-600 text-white font-semibold text-2xl px-12 py-4 rounded">Explore</p>
            </div>

        </div>
    </div>

    <div className="bg-purple-100 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="py-16 lg:py-28">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Testimonials
                </h2>
                <p className="w-full text-center mx-auto mt-5 text-lg">What our clients say ......</p>
            </div>
            <div className="mb-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map((item)=>(
                    <div key={item.id} className="bg-purple-200 rounded-lg p-10">
                    <BiMessageDetail className="mb-4 text-purple-800" size={30}/>
                    <p className="text-left">{item.review}</p>
                    <p className="text-purple-900 txt-lg font-bold mt-6">{item.name}</p>
                    <p className="text-gray-400">{item.designation + ", " + item.company}</p>
                    <div className="flex items-center mt-1 text-yellow-500">
                        {[...Array(item.rating)].map((_,index)=>(
                            <FaStar key={index}/>
                        ))}
                    </div>
                </div>
                )
                )}
            </div>
        </div>
    </div>

    <div className="bg-gray-900 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="flex flex-wrap ">
               {stats.map((item)=>{
                const Icon= iconMap[item.icon];
                return(
                     <div key={item.id} className="w-full md:w-1/2 lg:w-1/2 xl:w-1/4  p-5">
                <div className="rounded bg-red-500 p-10">
                 {Icon &&( <Icon className="text-white" size={44}/>)}   
                     <div className="mt-12 text-white">
                    <p className="text-5xl font-thin">{item.number}</p>
                    <h2 className="text-xl font-thin text-red-200 ml-1">{item.title}</h2>
                </div>
                </div>  
                </div>
                );

               })}
            </div>
            

        </div>
    </div>

    <div className="bg-red-100 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="flex flex-wrap">
                <div className="w-full my-auto lg:w-1/2 lg:pr-5">
                    <img className="rounded-3xl" src="https://lifestorebrigg.com/cdn/shop/products/image_55ba1c17-4167-4f5e-a4d9-48c28adf2ec7_1024x1024@2x.heic?v=1676390051" alt="a" /></div>
                <div className="w-full lg:w-1/2">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold">
                            Subscribe to our Newsletter
                        </h2>
                        <p className="mt-4 text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, repellat suscipit molestias hic autem nemo explicabo quis doloremque ratione nesciunt quidem magni ipsum quam aut necessitatibus molestiae impedit quia provident?
                        </p>
                        <div className="mt-12">
                            <form action="">
                                <div className="flex bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <FaUser className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Enter your name</span>

                                        <input className="w-full focus:outline-none border-b" type="text" />
                                    </div>
                                </div>
                                <div className="flex mt-3 bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <FaEnvelope className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Enter your email</span>

                                        <input className="w-full p-1 focus:outline-none border-b" type="text" />
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <input className="mr-2" type="checkbox" /> <span className="text-blue-600">I agree</span>
                                    <button className="w-full  block mt-3 font-semibold text-white bg-purple-500 rounded-lg py-2 px-4">Subscribe</button>
                                </div>

                            </form>
                        </div>

                    </div></div>
            </div>


        </div>
    </div>

     <div className="rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="py-16 lg:py-28">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Our Team
                </h2>
                <p className="w-full text-center mx-auto mt-5 text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quod blanditiis, ut ipsam ullam labore, laboriosam praesentium, porro hic reprehenderit cumque ipsum vel. Rem officiis magnam culpa nemo non voluptatum!</p>
            </div>
            <div className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {team.map((item)=>(
                        <div key={item.id} className="bg-purple-50 rounded-2xl p-10 text-center">
                        <img className="mx-auto rounded-2xl shadow-md w-full h-60 object-contain rounded-t-3xl" src={item.image} alt="a" />
                        <h2 className="mt-3 text-xl font-bold text-purple-900">
                         {item.name}
                        </h2>
                        <p className="text-gray-400 font-semibold mb-2">{item.role}</p>
                        <ul className="flex justify-center gap-2 mt-4">
                            <li className="p-2 bg-white shadow rounded-full"><IoIosMail className="text-purple-400" size={24}/></li>
                            <li className="p-2 bg-white shadow rounded-full"><FaFacebook className="text-purple-400" size={20}/></li>
                            <li className="p-2 bg-white shadow rounded-full"><IoLogoTwitter className="text-purple-400" size={20}/></li>
                        </ul>
                    </div>

                    ))}
                    
                </div>
            </div>
        </div>
    </div>

       <div className="bg-red-100 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="py-16 lg:py-28">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Contact Us
                </h2>
                <p className="w-full text-center mx-auto mt-5 text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quod blanditiis, ut ipsam ullam labore, laboriosam praesentium, porro hic reprehenderit cumque ipsum vel. Rem officiis magnam culpa nemo non voluptatum!</p>
            </div>
            <div className="lg:w-1/2 mx-auto mb-10">
                <form action="">
                                <div className="flex bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <FaUser className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Enter your name</span>

                                        <input className="w-full focus:outline-none border-b" type="text" />
                                    </div>
                                </div>
                                 <div className="flex mt-3 bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <FaEnvelope className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Enter your email</span>
                                        <input className="w-full p-1 focus:outline-none border-b" type="text" />
                                    </div>
                                </div>
                                <div className="flex mt-3 bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <IoIosOptions className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Choose one</span>
                                        <select className="w-full p-1 focus:outline-none border-b" id="">
                                            <option value="Design">Design</option>
                                            <option value="Web Development">Web Development</option>
                                            <option value="Digital Marketing">Digital Marketing</option>
                                            <option value="SEO">SEO</option>
                                            
                                        </select>

                                    </div>
                                </div>
                                  <div className="flex mt-3 bg-white border p-2 rounded-lg focus-within:border-purple-500">
                                    <div className="w-auto flex p-2 text-gray-300">
                                        <CiEdit className="my-auto h-6 w-6" />
                                    </div>

                                    <div className="w-full p-3">
                                        <span className="block text-gray-300">Give us your feedback</span>
                                        <textarea className="w-full p-1 focus:outline-none border-b" name="" id=""></textarea>

                                    </div>
                                </div>
                                <div className="mt-5">
                                    <button className="w-full block mt-3 font-semibold text-white bg-purple-500 rounded-lg py-2 px-4">Submit</button>
                                </div>

                            </form>
            </div>
        </div>
    </div>

      <div className="bg-purple-100 rounded-2xl p-5 mb-10">
        <div className="container mx-auto">
            <div className="py-16 lg:py-28">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Blogs
                </h2>
                <p className="w-full text-center mx-auto mt-5 text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore quod blanditiis, ut ipsam ullam labore, laboriosam praesentium...</p>
            </div>
            <div className="flex flex-wrap justify-center mb-28">
              {blogs.map((item)=>( 
                 <div key={item.id} className="lg:w-1/3 w-full md:
                 w-1/2 ">
                <div className="m-3">
                    <img className="w-full h-60 object-cover rounded-t-3xl" src={item.image} alt="a" />
                    <div className="bg-white rounded-b-3xl p-5">
                        <p className="text-sm font-bold text-gray-400">{item.date}</p>
                        <h3 className="text-lg md:text-2xl font-bold text-gray-700">{item.title}</h3>
                        <p className="mt-3"><span className="bg-gray-200 p-1 px-3 rounded-2xl text-sm">{item.category}</span></p>
                    </div>
                </div>
                </div>
              ))}
            </div>
            
        </div>
    </div>

     <div className="rounded-2xl p-5 mb-10">
        <div className="bg-gradient-to-r  from-purple-500 to-red-500 text-white container mx-auto rounded-3xl">
            <div className="py-16 lg:py-18">
                <h2 className="text-center text-3xl lg:text-5xl font-bold">
                    Let's do something Amazing
                </h2>
                <p className="lg:w-1/2 text-center mx-auto mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore...</p>
                <div className="flex mt-8">
                    <button className="mx-auto bg-white p-2 px-3 rounded text-purple-900 font-semibold">Contact Us</button>

                     
                </div>
            </div>
           
        </div>
    </div>

    <footer className="text-white rounded-2xl p-5  bg-gray-800">
        <div className="flex flex-wrap py-12">
            <div className="p-5 lg:p-10 w-full md:w-1/3">
            <h2 className="font-extrabold text-2xl">Agency</h2>
            <p className="text-gray-400 mt-3">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia, dolorem dignissimos nobis, numquam eligendi fugit modi nam, sapiente culpa accusamus exercitationem harum earum? Maxime ipsam officiis dolore, illo rerum minus?</p>
            </div>
            <div className="p-5 lg:p-10 w-full md:w-1/3">
             <h2 className="font-extrabold text-2xl">Address</h2>
           <p className="text-gray-400 mt-3">
             Address Line 1<br/>
            Address Line 2<br/>
            Address Line 3 <br/>
            pin-000000
           </p>
            </div>
            <div className="p-5 lg:p-10 w-full md:w-1/3">
            <h2 className="font-extrabold text-2xl">Address</h2>
           <p className="text-gray-400 mt-3">
             <a href="tel:+91000000">000-00-000</a><br/>
            <a href="mailto:contact@gmail.com">contact@gmail.com</a>
            <ul className="flex gap-2 mt-4">
                <li className="p-2 bg-white shadow rounded-full"><IoIosMail className="text-gray-400" size={24}/></li>
                <li className="p-2 bg-white shadow rounded-full"><FaFacebook className="text-gray-400" size={20}/></li>
                <li className="p-2 bg-white shadow rounded-full"><IoLogoTwitter className="text-gray-400" size={20}/></li>
            </ul>
           </p>
            </div>
        </div>
        <div className="text-center text-gray-500 border-t border-gray-500 pt-3">
            All rights reserved
        </div>
    </footer> 
        </div>
    );

}

export default Home;