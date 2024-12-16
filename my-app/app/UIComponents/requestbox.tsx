import LikeButton from "./likebutton";

export default function ReqBox(){
    return(
        <div className="flex flex-col w-2/5 m-4 border rounded-md p-4 justify-center">

            <span className="p-4">Like or DM the model for proposing your contract</span>
            <div className="flex w-100 justify-around p-4">
                <LikeButton/>
                <button className="border rounded-md px-10 bg-[#C8AE7E]">Message</button>
            </div>
            <span className="p-4">Expert respond within 5 mins on average</span>
            
        </div>
    )
}