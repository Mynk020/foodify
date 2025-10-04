import { Link } from "react-router-dom"

export default function(){
    return(
        <header className="bg-[#ff5200] py-8 font-bold">
            <div className="flex justify-between max-w-7xl mx-auto">
                <img className="w-40 h-12" src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" alt="" />
                <div className="text-white text-base flex gap-15 items-center">
                    <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                    <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partner With us</a>
                    <a href="" className="py-4 px-3 border border-white rounded-2xl">Get The App</a>
                    <button className="bg-black text-white h-13 w-33 rounded-2xl">Sign In</button>
                </div>
            </div>
            <div className="pt-16 pb-8 relative">
                <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="" />
                <img className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="" />
                <div className="text-5xl text-white max-w-[60%] max-w-7xl mx-auto text-center">
                    Order food. Discover best<br/> 
                    restaurants. Swiggy it!
                </div>
                <br />
                <div>
                    <div className="max-w-[70%] container mx-auto flex gap-5 mt-10">
                        <input className="bg-white w-[30%] text-4 px-6 py-4 rounded-2xl ml-30" type="text" placeholder="Enter your delivery location"/>
                        <input className="bg-white w-[40%] text-4 px-6 py-4 rounded-2xl" type="text" placeholder="Search for restaurant, item or more" />
                    </div>
                </div>
                <div className="max-w-[80%] flex container mx-auto">
                    <Link to="/restaurant"><img className="w-100 h-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png" alt="" /></Link>
                    <a href="https://www.swiggy.com/dineout" target="_blank"><img className="w-100 h-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png" alt="" /></a>
                    <a href="https://www.swiggy.com/genie" target="_blank"><img className="w-100 h-100" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/30/1ba3942e-67ff-4100-8f2e-7bcd92a0cc94_Genie3BU.png" alt="" /></a>
                    
                </div>
            </div>
        </header>
    )
  }