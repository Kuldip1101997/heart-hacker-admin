import React, { useState, useRef, useEffect } from 'react'
import { MdOutlineFileUpload } from "react-icons/md";
import { useRouter } from "next/router";
import { IoCloseCircleOutline } from "react-icons/io5";
import { Api, ApiFormData } from '@/services/service';
import SelectSearch from 'react-select-search';
import { OutlinedInput } from '@mui/material';
import 'react-select-search/style.css'

function Settings(props) {
    const router = useRouter();
    const [submitted, setSubmitted] = useState(false);
    const f = useRef(null);
    const f2 = useRef(null);
    const f3 = useRef(null);
    const [carouselImg, setCarouselImg] = useState([]);
    const [singleImg, setSingleImg] = useState('');
    const [settingsId, setSettingsId] = useState('');
    const [singleUrl, setSingleUrl] = useState('');

    const [productVideo, setProductVideo] = useState([]);
    const [productSingleVideo, setProductSingleVideo] = useState({});
    const [productImg, setProductImg] = useState([]);
    const [productSingleImg, setProductSingleImg] = useState({});
    const [productsList, setProductsList] = useState([]);

    const options = [
        { name: 'Swedish', value: 'sv' },
        // { name: 'English', value: 'en' },
        // {
        //     type: 'group',
        //     name: 'Group name',
        //     items: [
        //         { name: 'Spanish', value: 'es' },
        //     ]
        // },
    ];

    useEffect(() => {
        getsetting()
        getProduct()
    }, [])

    const getProduct = async () => {
        props.loader(true);
        Api("get", "getProduct", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setProductsList(res.data);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        const data = new FormData()
        data.append('file', file)
        props.loader(true);
        ApiFormData("post", "/user/fileupload", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    setSingleImg(res.data.file)
                    props.toaster({ type: "success", message: res.data.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
        const reader = new FileReader();
    };

    const handleImageChange2 = (event, eve) => {
        const file = event.target.files[0];
        const data = new FormData()
        data.append('file', file)
        props.loader(true);
        ApiFormData("post", "/user/fileupload", data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    if (eve === 'setProductSingleVideo') {
                        setProductSingleVideo({
                            ...productSingleVideo, url: res.data.file
                        })
                    }

                    if (eve === 'setProductSingleImg') {
                        setProductSingleImg({
                            ...productSingleImg, url: res.data.file
                        })
                    }
                    // [eve](res.data.file)
                    props.toaster({ type: "success", message: res.data.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
        const reader = new FileReader();
    };

    const submit = (e) => {
        e.preventDefault();
        console.log(carouselImg);
        props.loader(true);
        let data = {
            carousel: carouselImg,
            videos: productVideo,
            modelCard: productImg
        };
        if (settingsId) {
            data.id = settingsId
        }
        console.log(data);
        props.loader(true);
        Api("post", `${settingsId ? `updatesetting` : `createsetting`}`, data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.success) {

                    setSubmitted(false);
                    props.toaster({ type: "success", message: res?.message });
                } else {
                    props.loader(false);
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getsetting = async () => {
        props.loader(true);
        Api("get", 'getsetting', '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res?.success) {
                    if (res?.setting.length > 0) {
                        setSettingsId(res?.setting[0]._id)
                        setCarouselImg(res?.setting[0].carousel)
                        setProductImg(res?.setting[0].modelCard)
                        setProductVideo(res?.setting[0].videos)
                    }
                    // setCarouselImg(res?.setting)
                    // props.toaster({ type: "success", message: res?.message });
                } else {
                    props.loader(false);
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    }

    const closeIcon = (item) => {
        const d = carouselImg.filter((f) => f !== item);
        setCarouselImg(d)
    }

    const closeIcon3 = (item) => {
        const d = productImg.filter((f) => f.product !== item.product);
        setProductImg(d)
    }

    const closeIcon2 = (item) => {
        const d = productVideo.filter((f) => f.product !== item.product);
        setProductVideo(d)
    }


    return (
        <>
            <section className=" w-full h-full bg-transparent md:pt-5 pt-2 pb-5 pl-5 pr-5">
                <p className="text-white font-bold  md:text-[32px] text-2xl md:pb-0 pb-3">Carousel</p>

                <section className='px-5 pt-5 md:pb-36 pb-32 bg-white h-full rounded-[12px] overflow-scroll md:mt-9 mt-5'>
                    <form className="w-full" onSubmit={submit}>

                        <div className='border border-custom-newGrayColor rounded-md p-5'>

                            <div className="relative w-full">
                                <div className="w-full">
                                    <p className="text-custom-gray text-lg font-semibold">Carousel Images</p>
                                    <div className="border rounded-md p-2 w-full bg-custom-light flex justify-start items-center">
                                        <input
                                            className="outline-none bg-custom-light md:w-[90%] w-[85%]"
                                            type="text"
                                            placeholder="Carousel Images"
                                            value={singleImg}
                                            onChange={(text) => {
                                                setSingleImg(text.target.value)
                                            }}
                                        // required
                                        />
                                    </div>
                                    {submitted && carouselImg.carousel_image === "" && (
                                        <p className="text-red-700 mt-1">Carousel Images is required</p>
                                    )}
                                </div>

                                <div className="absolute top-[32px] md:right-[10px]  right-[10px]">
                                    <MdOutlineFileUpload className="text-black h-8 w-8"
                                        onClick={() => {
                                            f.current.click();
                                        }} />
                                    <input type="file"
                                        ref={f}
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            </div>

                            <div className='flex justify-end items-end mt-5'>
                                <p className="text-white bg-custom-red rounded-[10px] text-center  text-md py-2 w-36 cursor-pointer" onClick={() => {
                                    if (singleImg === "") {
                                        props.toaster({ type: "error", message: "Carousel Images is required" });
                                        return
                                    }
                                    setCarouselImg([...carouselImg, singleImg]); setSingleImg('');
                                }}>Add</p>
                            </div>
                            <div className='flex md:flex-row flex-wrap md:gap-5 gap-4 mt-5'>
                                {carouselImg?.map((item, i) => (<div className='relative' key={i}>
                                    <img className='md:w-20 w-[85px] h-20 object-contain' src={item} />
                                    <IoCloseCircleOutline className='text-red-700 cursor-pointer h-3 w-3 absolute left-[5px] top-[10px]' onClick={() => { closeIcon(item) }} />
                                </div>
                                ))}
                            </div>

                        </div>

                        <div className='border border-custom-newGrayColor rounded-md p-5 mt-5'>
                            <div className="relative w-full">
                                <div className="w-full">
                                    <p className="text-custom-gray text-lg font-semibold">Product Video Images</p>
                                    <div className="border rounded-md p-2 w-full bg-custom-light flex justify-start items-center">
                                        <input
                                            className="outline-none bg-custom-light md:w-[90%] w-[85%]"
                                            type="text"
                                            name='productSingleVideo'
                                            placeholder="Video Url"
                                            value={productSingleVideo.url}
                                            onChange={(text) => {
                                                setProductSingleVideo({ ...productSingleVideo, url: text.target.value })

                                            }}
                                        // required
                                        />
                                    </div>
                                    {/* {submitted && carouselImg.carousel_image === "" && (
                                        <p className="text-red-700 mt-1">Carousel Images is required</p>
                                    )} */}
                                </div>

                                <div className="absolute top-[32px] md:right-[10px]  right-[10px]">
                                    <MdOutlineFileUpload className="text-black h-8 w-8"
                                        onClick={() => {
                                            f2.current.click();
                                        }} />
                                    <input type="file"
                                        ref={f2}
                                        className="hidden"
                                        onChange={(e) => { handleImageChange2(e, 'setProductSingleVideo', 'url') }}
                                    />
                                </div>
                            </div>

                            <div className='px-1 w-full bg-transparent border rounded-[10px] mt-5'>
                                <select
                                    value={productSingleVideo?.product}
                                    onChange={(newValue) => {
                                        const product = productsList.find(f => f._id === newValue.target.value)
                                        setProductSingleVideo({ ...productSingleVideo, product: newValue.target.value, productName: product.name })
                                    }}
                                    className='bg-transparent w-full md:h-[46px] h-[40px]   outline-none text-custom-darkGrayColor text-base font-light' placeholder='Select Product Images' >
                                    <option value='' className='p-5'>Select Product</option>
                                    {productsList.map((item, i) => (<option key={i} value={item?._id} className='p-5'>{item?.name}</option>))}
                                </select>
                            </div>

                            <div className='flex justify-end items-end mt-5'>
                                <p className="text-white bg-custom-red rounded-[10px] text-center  text-md py-2 w-36 cursor-pointer" onClick={() => {
                                    if (productSingleVideo.url === "" || productSingleVideo?.product === "") {
                                        props.toaster({ type: "error", message: "All field required" });
                                        return
                                    }
                                    setProductVideo([...productVideo, productSingleVideo]); setProductSingleVideo({});
                                }}>Add</p>
                            </div>



                            <div className='flex md:flex-row flex-wrap md:gap-5 gap-4 mt-5'>
                                {productVideo?.map((item, i) => (<div className='relative' key={i}>
                                    <img className='md:w-20 w-[85px] h-20 object-contain' src={item.url} />
                                    <IoCloseCircleOutline className='text-red-700 cursor-pointer h-3 w-3 absolute left-[5px] top-[10px]' onClick={() => { closeIcon2(item) }} />
                                    <p className="text-custom-gray text-xs font-semibold">{item.productName}</p>
                                </div>
                                ))}
                            </div>
                        </div>


                        <div className='border border-custom-newGrayColor rounded-md p-5 mt-5'>
                            <div className="relative w-full">
                                <div className="w-full">
                                    <p className="text-custom-gray text-lg font-semibold">Product Model Images</p>
                                    <div className="border rounded-md p-2 w-full bg-custom-light flex justify-start items-center">
                                        <input
                                            className="outline-none bg-custom-light md:w-[90%] w-[85%]"
                                            type="text"
                                            name='productSingleImg'
                                            placeholder="Carousel Images"
                                            value={productSingleImg?.url}
                                            onChange={(text) => {
                                                setProductSingleImg({ ...productSingleImg, url: text.target.value })

                                            }}
                                        // required
                                        />
                                    </div>
                                    {/* {submitted && carouselImg.carousel_image === "" && (
                                        <p className="text-red-700 mt-1">Carousel Images is required</p>
                                    )} */}
                                </div>

                                <div className="absolute top-[32px] md:right-[10px]  right-[10px]">
                                    <MdOutlineFileUpload className="text-black h-8 w-8"
                                        onClick={() => {
                                            f3.current.click();
                                        }} />
                                    <input type="file"
                                        ref={f3}
                                        className="hidden"
                                        onChange={(e) => { handleImageChange2(e, 'setProductSingleImg', 'url') }}
                                    />
                                </div>
                            </div>

                            <div className='px-1 w-full bg-transparent border rounded-[10px] mt-5'>
                                <select
                                    value={productSingleImg?.product}
                                    onChange={(newValue) => {
                                        // const product = productsList.find(f => f._id === newValue.target.value)
                                        setProductSingleImg({ ...productSingleImg, product: newValue.target.value })
                                    }}
                                    className='bg-transparent w-full md:h-[46px] h-[40px]   outline-none text-custom-darkGrayColor text-base font-light' placeholder='Select Product Images' >
                                    <option value='' className='p-5'>Select Product</option>
                                    {productsList.map((item, i) => (<option key={i} value={item?._id} className='p-5'>{item?.name}</option>))}
                                </select>
                            </div>

                            <div className='flex justify-end items-end mt-5'>
                                <p className="text-white bg-custom-red rounded-[10px] text-center  text-md py-2 w-36 cursor-pointer" onClick={() => {
                                    if (productSingleImg.url === "" || productSingleImg?.product === "") {
                                        props.toaster({ type: "error", message: "All field required" });
                                        return
                                    }
                                    setProductImg([...productImg, productSingleImg]); setProductSingleImg({});
                                }}>Add</p>
                            </div>



                            <div className='flex md:flex-row flex-wrap md:gap-5 gap-4 mt-5'>
                                {productImg?.map((item, i) => (<div className='relative' key={i}>
                                    <img className='md:w-20 w-[85px] h-20 object-contain' src={item.url} />
                                    <IoCloseCircleOutline className='text-red-700 cursor-pointer h-3 w-3 absolute left-[5px] top-[10px]' onClick={() => { closeIcon3(item) }} />
                                    {/* <p className="text-custom-gray text-xs font-semibold">{item.productName}</p> */}
                                </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-between mt-4 gap-5">
                            <button type="submit" className="text-white bg-custom-red rounded-[10px]  text-md py-21 w-36 h-10">Submit</button>
                        </div>
                    </form>
                </section>
            </section>
        </>
    )
}

export default Settings
