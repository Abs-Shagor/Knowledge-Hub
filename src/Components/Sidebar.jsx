import { useState } from "react";

function Sidebar({Bblogs, BblogsTime}) {


    return (
        <div className=" flex-2/6">
            <div className=" bg-gray-200 p-5 rounded-lg">
                <p className=" text-[20px] text-blue-600 font-medium ">Spend time on read: {BblogsTime} min</p>
            </div>
            <div className="bg-gray-200 p-5 rounded-lg mt-5">
                <h3 className=" text-[20px] font-semibold " >Bookmarked Blogs: {Bblogs.length} </h3>

                {
                    Bblogs.map(blog => {
                        return (
                            <div className=" bg-white font-medium p-5 rounded-lg mt-3">
                                <p>{blog}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
export default Sidebar;