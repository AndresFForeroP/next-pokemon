import { IoBrowsersOutline, IoCalculator, IoFootball, IoHeadsetOutline, IoLogoReact, IoStar } from 'react-icons/io5';
import Image from 'next/image';
import { SidebarMenuItem } from './SidebarMenuItem';

const menuItems = [
    {
        path: "/dashboard/main",
        icon: <IoBrowsersOutline size={25}></IoBrowsersOutline>,
        title: "Dashboard",
        subtitle: "Visualizacion"
    },
    {
        path: "/dashboard/counter",
        icon: <IoCalculator size={25}></IoCalculator>,
        title: "Counter",
        subtitle: "Contador Client Side"
    },
    {
        path: "/dashboard/pokemon",
        icon: <IoFootball size={25}></IoFootball>,
        title: "Pokemones",
        subtitle: "Generacion Estatica"
    },
    {
        path: "/dashboard/favorites",
        icon: <IoHeadsetOutline size={25}/>,
        title: "Favoritos",
        subtitle: "Global state"
    }

]
export const Sidebar = () => {
  return (
    <div id="menu" className="bg-gray-900 min-h-screen z-10 text-slate-300 w-100 left-0 ">
            <div id="logo" className="my-4 px-6">
                <h1 className="flex items-center text-lg md:text-2xl font-bold text-white">
                    <IoLogoReact></IoLogoReact>
                    <span>Dash</span>
                    <span className="text-blue-500">8</span>
                </h1>
                <p className="text-slate-500 text-sm">Manage your actions and activities</p>
            </div>
            <div id="profile" className="px-6 py-10">
                <p className="text-slate-500">Welcome back,</p>
                <a href="#" className="inline-flex space-x-2 items-center">
                    <span>
                        <Image
                        className="rounded-full w-8 h-8"
                        src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=128&q=80"
                        alt="Edward Tompson"
                        width={32}
                        height={32}
                        />
                    </span>
                    <span className="text-sm md:text-base font-bold">
                        Edward Tompson
                    </span>
                    </a>
            </div>
            <div id="nav" className="w-full px-6">

                {
                menuItems.map( item => (
                    <SidebarMenuItem key={item.path} {...item}></SidebarMenuItem>
                ))
                }

                
            </div>
        </div>
  )
}