"use client"


import { IoCartOutline } from "react-icons/io5"
import { SimpleWidget } from "../SimpleWidge"
import { useAppSelector } from "@/store"

export const WidgetsGrid = () => {
    const isCart = useAppSelector( (state) => state.counter.count);
  return (
    <div className="flex flex-wrap m-5">
        <SimpleWidget
         title={`${isCart}`}
         subtitle="Contador"
         label= "Contador"
         icon= {<IoCartOutline size={70} className="text-blue-600"/>}

        />

    </div>
  )
}
