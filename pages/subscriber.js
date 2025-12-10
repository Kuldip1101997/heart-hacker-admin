import React, { useMemo, useState, useEffect } from 'react'
import Table, { indexID } from '@/components/table'
import { Api } from '@/services/service';
import { useRouter } from 'next/router'
import moment from 'moment';
import { MdOutlineDelete } from 'react-icons/md';
import Swal from "sweetalert2";

function Subscriber(props) {
    const router = useRouter()
    const [subscriber, setsubscriber] = useState([]);

    useEffect(() => {
        getSubscriber();
    }, []);

    const getSubscriber = () => {
        props.loader(true);
        Api("get", "get-subscriber", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setsubscriber(res?.data);
                } else {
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

    const Alert = (user) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to proceed with the deletion?",
            icon: "warning",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonText: "Delete"
        })
            .then(function (result) {
                if (result.isConfirmed) {
                    const data = {
                        id: user._id,
                    }
                    console.log(data)
                    console.log(user)
                    // return
                    props.loader(true);
                    Api("post", "del-subscriber", data, router).then(
                        (res) => {
                            console.log("res================>", res);
                            props.loader(false);

                            if (res?.status) {

                                getSubscriber()
                                props.toaster({ type: "success", message: res?.data?.message });
                            } else {
                                console.log(res?.data?.message);
                                props.toaster({ type: "error", message: res?.data?.message });
                            }
                        },
                        (err) => {
                            props.loader(false);
                            console.log(err);
                            props.toaster({ type: "error", message: err?.data.message });
                        }
                    );
                }
                else if (result.isDenied) { }
            });
    };
    function dataFormet({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{moment(value).format("DD/MM/YYYY")}</p>
            </div>
        )
    }

    // const dataFormet = ({ velue }) => moment(velue).format("DD/MM/YYYY");

    const columns = useMemo(
        () => [
            {
                Header: "No",
                Cell: indexID,
            },

            {
                Header: "Date",
                accessor: "createdAt",
                Cell: dataFormet,
            },

            {
                Header: "Email",
                accessor: "email",
                Cell: email
            },
            {
                Header: "Action",
                Cell: Action,
            },
        ],
        []
    );

    function email({ value }) {
        return (
            < div>
                <p className='text-custom-black text-base font-normal text-center'>{value}</p>
            </div>
        )
    }

    function Action({ row }) {
        // console.log(row?.original)
        return (
            < div className='flex gap-3 justify-center items-center'>
                <button onClick={() => { Alert(row?.original) }} className='h-10 w-10 bg-custom-blue flex justify-center items-center rounded'><MdOutlineDelete className='h-5 w-5 text-white' /></button>
            </div >
        )
    }

    return (
        <section className=" w-full h-full bg-transparent md:pt-5 pt-2 pb-5 pl-5 pr-5">
            <p className="text-white font-bold  md:text-[32px] text-2xl md:pb-0 pb-3">Subscriber</p>

            <section className='px-5 pt-5 md:pb-32 pb-28 bg-white h-full rounded-[12px] overflow-scroll md:mt-9 mt-5'>
                {/* shadow-2xl  */}


                <Table columns={columns} data={subscriber} />
            </section>
        </section>
    )
}

export default Subscriber
