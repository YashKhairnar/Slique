import ChatBox from "../UIComponents/ChatBox";
import Navbar from "../UIComponents/Navbar";
import VerticalNavbar from "../UIComponents/verticalNavbar";


export default function message(){
    return(
        <div>
            <Navbar/>
            <VerticalNavbar/>
            <ChatBox/>
        </div>
    );
}