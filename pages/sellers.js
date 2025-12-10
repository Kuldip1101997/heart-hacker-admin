import React, { useMemo, useState, useEffect } from 'react'
import Table, { indexID } from '@/components/table'
import { Api } from '@/services/service';
import { useRouter } from 'next/router'
import moment from 'moment';
import Dialog from "@mui/material/Dialog";
import { IoCloseCircleOutline } from "react-icons/io5";
import Avatar from "@mui/material/Avatar";
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { Navigation } from 'swiper/modules';

function Sellers(props) {
    const router = useRouter()
    const [sellersData, setSellersData] = useState([]);
    const [viewPopup, setviewPopup] = useState(false)
    const [popupData, setPopupData] = useState({});
    const [driverdata, setdriverdata] = useState([]);
    const [currentIndex, setCuurentIndex] = useState(0)

    useEffect(() => {
        getuserlist()
    }, [])

    const handleClose = () => {
        setviewPopup(false);
        setPopupData({})
        setdriverdata([])
    };

    // const singleData = [
    //     {
    //         img: driverdata?.docimg
    //     },
    //     {
    //         img: driverdata?.vehicleimg
    //     },
    // ]

    const getuserlist = async () => {
        props.loader(true);
        Api("get", "getSellerList", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setSellersData(res.data);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    function name({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function email({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function date({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{moment(value).format('DD MMM YYYY')}</p>
            </div>
        )
    }

    function mobile({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function status({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>Status</p>
            </div>
        )
    }

    const info = ({ value, row }) => {
        //console.log(row.original._id)
        return (
            <div className=" p-4  flex items-center  justify-center">
                <button className="h-[38px] w-[93px] bg-[#FE3E0020] text-custom-red text-base	font-normal rounded-[8px]" onClick={() => {
                    setviewPopup(true)
                    setPopupData(row.original)
                    setdriverdata([
                        {
                            img: row.original?.store?.identity
                        },
                        {
                            img: row.original?.store?.kbis
                        }
                    ])
                }}>See</button>
            </div>
        );
    };

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                // accessor: "_id",
                Cell: indexID,
            },
            {
                Header: "NAME",
                accessor: 'username',
                Cell: name
            },
            {
                Header: "E-mail",
                accessor: 'email',
                Cell: email
            },
            {
                Header: "DATE",
                accessor: 'createdAt',
                Cell: date
            },
            {
                Header: "Mobile",
                accessor: 'number',
                Cell: mobile
            },
            // {
            //     Header: "Status",
            //     accessor: 'status',
            //     Cell: status
            // },
            {
                Header: "See Details",
                // accessor: "view",
                Cell: info,
            },
        ],
        []
    );

    return (
        <section className=" w-full h-full bg-transparent md:pt-5 pt-2 pb-5 pl-5 pr-5">
            <p className="text-white font-bold  md:text-[32px] text-2xl md:pb-0 pb-3">Sellers</p>

            <section className='px-5 pt-5 pb-5 bg-white h-full rounded-[12px] overflow-scroll md:mt-9 mt-5'>
                {/* shadow-2xl  */}
                <div className='bg-white border border-custom-lightGrayColor w-full md:h-[70px] rounded-[10px] md:py-0 py-5'>
                    <div className='md:grid md:grid-cols-10 grid-cols-1 w-full h-full '>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor md:px-0 px-5'>
                            <img className='w-[20px] h-[23px]' src='/filterImg.png' />
                        </div>
                        <div className='flex md:justify-center justify-start items-center md:border-r md:border-r-custom-lightGrayColor md:px-0 px-5 md:pt-0 pt-5 md:pb-0 pb-3'>
                            <p className='text-custom-black text-sm	font-bold'>Filter By</p>
                        </div>
                        <div className='col-span-8 flex justify-start items-center '>
                            <input className='px-5' type='date' placeholder='Date' />
                        </div>
                    </div>
                </div>

                {viewPopup && (
                    <Dialog open={viewPopup} onClose={handleClose} maxWidth='md'>
                        <div className="p-5  bg-white relative overflow-hidden">
                            <IoCloseCircleOutline
                                className="text-black h-8 w-8 absolute right-2 top-2"
                                onClick={handleClose}
                            />
                            <div className="md:flex justify-between border-b-2 border-b-gray-300 py-2">
                                <div className="">

                                    <div className="md:flex flex-row justify-start items-start">
                                        <Avatar
                                            // alt={singleData.username}
                                            // src={singleData.profile}
                                            sx={{ width: 60, height: 60 }}
                                        />
                                        <div className="flex flex-col justify-start items-start md:pl-5">
                                            <p className="text-base font-bold text-custom-black md:pt-0 pt-2">{popupData?.username}</p>
                                            <p className="text-base font-semibold text-custom-newBlack pt-2">{popupData?.email}</p>
                                            <p className="text-sm font-semibold text-custom-black pt-2">{popupData?.number}</p>
                                        </div>
                                    </div>

                                </div>

                                {<div className="flex md:justify-center justify-start items-center min-w-[400px] md:border-l-2 md:border-l-gray-300 ">
                                    <div className="flex flex-col justify-start items-start md:pl-5 w-[50%]">
                                        <div className="flex justify-between items-center w-full md:pt-0 pt-2">
                                            <p className="text-sm font-normal text-custom-black">Total Order</p>
                                            <p className="text-sm font-normal text-custom-black">80</p>
                                        </div>
                                        <div className="flex justify-between items-center w-full pt-2">
                                            <p className="text-sm font-normal text-custom-black">Total earning</p>
                                            <p className="text-sm font-normal text-custom-black">150</p>
                                        </div>
                                    </div>
                                </div>}
                            </div>
                            <p className="text-custom-black text-base font-bold pt-2">
                                Uploaded Document
                            </p>


                            <Swiper navigation={true} modules={[Navigation]} className="mySwiper mt-5 md:w-[880px] w-68" onRealIndexChange={(newindex) => setCuurentIndex(newindex.activeIndex)} onSlideChange={() => console.log('slide change')}
                                onSwiper={(swiper) => console.log(swiper)}>
                                {driverdata?.map((item, i) => (<SwiperSlide onKeyUpCapture={i}>
                                    <div className="w-full flex justify-center">
                                        <div className="md:w-80 md:h-64 w-60 h-48 relative rounded-lg">
                                            <img
                                                src={item?.img}
                                                alt="icon"
                                                layout="responsive"
                                                className="rounded-sm md:w-80 md:h-64 w-60 h-48"
                                            />
                                        </div>
                                    </div>
                                </SwiperSlide>))}

                            </Swiper>

                            <div className="md:h-12">
                                <div className="flex  mt-5  justify-center  gap-5">
                                    {popupData?.store.verification != 'VERIFIED' &&
                                        <button className='text-white text-lg font-bold w-[274px] h-[50px] rounded-[12px] bg-custom-lightBlue'
                                        // onClick={() => {
                                        //     submit(deleteid, "VERIFIED");
                                        // }}
                                        >Verify</button>}
                                    {popupData?.store.verification != 'SUSPEND' &&
                                        <button className='text-white text-lg font-bold w-[274px] h-[50px] rounded-[12px] bg-custom-lightRed'
                                        // onClick={() => {
                                        //     submit(deleteid, "SUSPEND");
                                        // }}
                                        >Suspend</button>}
                                </div>

                            </div>

                        </div>
                    </Dialog>
                )}

                <div className=''>
                    <Table columns={columns} data={sellersData} />
                </div>
            </section>
        </section>
    )
}

export default Sellers
