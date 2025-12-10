
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useContext } from 'react'
import { AiOutlineBulb } from 'react-icons/ai'
import { MdDashboard } from 'react-icons/md'
import { FaUser } from 'react-icons/fa'
import { FiPackage } from 'react-icons/fi'
import { FaSackDollar } from 'react-icons/fa6'
import { MdSupportAgent, MdContentPaste } from 'react-icons/md'
import { VscFeedback } from 'react-icons/vsc'
import { ImCross } from 'react-icons/im'
import { userContext } from '@/pages/_app'
import { BiSolidCategory } from "react-icons/bi";
import { MdSubscriptions, MdPayments, MdOutlineTouchApp, MdCleaningServices } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";
import { MdOutlineColorLens } from "react-icons/md";
import { FaChevronDown } from "react-icons/fa";
import { IoIosContact } from 'react-icons/io'

const SidePannel = ({ setOpenTab, openTab }) => {
    const [user, setUser] = useContext(userContext)
    const router = useRouter();

    const logOutHandler = () => {
        localStorage.removeItem("PBuser")
        localStorage.removeItem("token")
        setUser({})
        router.push('/login')
    }


    return (
        <>
            <div className='xl:w-[300px] fixed top-0 left-0 z-20  md:w-[250px] sm:w-[200px] hidden sm:grid grid-rows-5 h-screen overflow-hidden'>
                <div className='p-5'>
                    <div className='bg-white  rounded-[12px] overflow-y-auto p-5'>

                        <div className='pt-5 pb-5 row-span-1 w-full flex items-center justify-center cursor-pointer border-b-2 border-b-white' onClick={(() => router.push('/'))}>
                            <img src="/Logo.png" alt="" className='w-full h-full object-contain' />
                        </div>

                        <div className='flex flex-col justify-between row-span-4  w-full'>
                            <ul className='w-full flex flex-col text-left '>
                                <Link href={'/'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname === ('/') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <MdDashboard className='text-3xl' />
                                        </div>
                                        Dashboard
                                    </div>
                                </Link>

                                <Link href={'/products'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('products') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <AiFillProduct className='text-3xl' />
                                        </div>
                                        Products
                                    </div>
                                </Link>

                                <Link href={'/add-product'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('add-product') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <AiFillProduct className='text-3xl' />
                                        </div>
                                        Add Product
                                    </div>
                                </Link>



                                {/* <Link href={'/queries'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('queries') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <AiFillProduct className='text-3xl' />
                                        </div>
                                        Queries
                                    </div>
                                </Link> */}

                                <Link href={'/orders'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('orders') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <AiFillProduct className='text-3xl' />
                                        </div>
                                        Orders
                                    </div>
                                </Link>

                                {/* <Link href={'/sellers'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('sellers') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <AiFillProduct className='text-3xl' />
                                        </div>
                                        Sellers
                                    </div>
                                </Link> */}

                                {/* <Link href={'/customer'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('customer') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <IoIosContact className='text-3xl' />
                                        </div>
                                        Customer
                                    </div>
                                </Link> */}

                                <Link href={'/categories'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('categories') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <BiSolidCategory className='text-3xl' />
                                        </div>
                                        Categories
                                    </div>
                                </Link>

                                <Link href={'/settings'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('settings') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <IoSettings className='text-3xl' />
                                        </div>
                                        Settings
                                    </div>
                                </Link>

                                <Link href={'/subscriber'} className={`flex items-center w-full cursor-pointer group hover:bg-custom-red hover:text-white border-t-2 border-b-2 border-white ${router.pathname.includes('subscriber') ? 'bg-custom-red text-white rounded-[12px]' : 'text-custom-darkBlueColor'}`}>
                                    <div className=' py-3 pl-6 font-semibold flex items-center gap-4 w-full'>
                                        <div className='w-6'>
                                            <MdSubscriptions className='text-3xl' />
                                        </div>
                                        Subscriber
                                    </div>
                                </Link>

                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className={`w-full absolute top-0 left-0 z-40 sm:hidden flex flex-col h-screen max-h-screen overflow-hidden bg-custom-red ${openTab ? 'scale-x-100' : 'scale-x-0'} transition-all duration-300 origin-left`}>
                <div className=' row-span-1  w-full text-white  relative '>
                    <ImCross className='absolute top-4 right-4 z-40 text-2xl' onClick={() => setOpenTab(!openTab)} />
                    <div className='flex items-center gap-3 w-full  p-3'>
                        <div className='bg-white p-1 rounded overflow-hidden'>
                            <img src="/Logo.png" alt="" className='w-[182px] h-[44px] object-contain' />
                        </div>
                        <div className='flex flex-col text-left justify-center'>
                            {/* <p className='text-lg font-semibold'>
                                Octopusgifts
                            </p> */}
                            <p className='-mt-2 text-sm'>{user?.fullName}</p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col justify-center items-start row-span-2 h-full  w-full'>
                    {/* <div className=' row-span-1 w-full flex items-center justify-center cursor-pointer text-white border-b border-b-white' onClick={(() => router.push('/'))}>
                        <img src="/Logo.png" alt="" className='w-[200px]  object-contain' />
                    </div> */}
                    <ul className='w-full h-full flex flex-col text-left justify-start items-center '>
                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-t-2 border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <MdDashboard className='text-2xl' />
                                </div>
                                <Link href={'/'} >Dashboard</Link>
                            </div>
                        </li>

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <AiFillProduct className='text-2xl' />
                                </div>
                                <Link href={'/products'} >Products</Link>
                            </div>
                        </li>

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <AiFillProduct className='text-2xl' />
                                </div>
                                <Link href={'/add-product'} >Add Product</Link>
                            </div>
                        </li>



                        {/* <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <AiFillProduct className='text-2xl' />
                                </div>
                                <Link href={'/queries'} >Queries</Link>
                            </div>
                        </li> */}

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <AiFillProduct className='text-2xl' />
                                </div>
                                <Link href={'/orders'}>Orders</Link>
                            </div>
                        </li>

                        {/* <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <AiFillProduct className='text-2xl' />
                                </div>
                                <Link href={'/sellers'}>Sellers</Link>
                            </div>
                        </li> */}

                        {/* <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <IoIosContact className='text-2xl' />
                                </div>
                                <Link href={'/customer'}>Customer</Link>
                            </div>
                        </li> */}

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <BiSolidCategory className='text-2xl' />
                                </div>
                                <Link href={'/categories'}>Categories</Link>
                            </div>
                        </li>

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <IoSettings className='text-2xl' />
                                </div>
                                <Link href={'/settings'}>Settings</Link>
                            </div>
                        </li>

                        <li className='w-full flex items-center text-white cursor-pointer group hover:bg-custom-lightGray hover:text-custom-blue border-b-2 border-white'>
                            <div className=' py-2 pl-6 font-semibold flex items-center gap-4 ' onClick={() => setOpenTab(!openTab)}>
                                <div className='w-6'>
                                    <MdSubscriptions className='text-2xl' />
                                </div>
                                <Link href={'/subscriber'}>Subscriber</Link>
                            </div>
                        </li>

                    </ul>
                </div>

            </div>

        </>
    )
}

export default SidePannel