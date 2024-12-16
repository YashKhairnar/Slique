import LikeButton from "./likebutton";

export default function ReqBox(){
    return(
        <div className="flex flex-col">
            <span>Like or DM the model for proposing your contract</span>
            <div>
                <LikeButton/>
            </div>
        </div>
    )
}