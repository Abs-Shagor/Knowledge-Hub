import { useEffect, useState } from "react";

function Blogs({BblogsHandle}) {

    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        fetch('blogAPI.json')
        .then(res => res.json())
        .then(data => {
            setBlogs(data);
        })
    }, [])
    console.log(blogs.length);


    return(
        <div className=" flex-4/6  ">
            {
                blogs.map(blog => {
                    return(
                        <div className="mb-30">
                            {/* Cover picture section */}
                            <img className="w-full max-h-[250px] rounded-lg" src={blog.cover_img} alt="not found" />
                            
                            {/* Author profile section */}
                            <div className=" flex justify-between items-center my-5">
                                <div className=" flex items-center gap-3 ">
                                    <img className=" w-[50px] h-[50px] rounded-full bg-[#d6cece] p-[2px] " src={ blog.author_img } alt="" />
                                    <div>
                                        <h3 className=" text-[20px] font-semibold "> {blog.author_name} </h3>
                                        <p className="text-gray-500"> Posted on {blog.post_date} </p>
                                    </div>
                                </div>
                                <div className=" flex items-center gap-1 text-gray-500 ">
                                    <p>{blog.reading_time} min read</p>
                                    <div onClick={() => BblogsHandle(blog.title, blog.reading_time)} className=" cursor-pointer ">
                                        <i className="fas fa-bookmark "></i>
                                    </div>
                                </div>
                            </div>

                            {/* title */}
                            <h2 className=" text-[40px] font-semibold " > {blog.title} </h2>

                            {/* hashtags */}
                            <p className="text-gray-500 mt-5 mb-3 "> {blog.hashtags} </p>
                            <p className="text-blue-600 underline " >Mark as read</p>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Blogs; 