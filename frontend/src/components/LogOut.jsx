import "../style/LogOut.css"
import {useNavigate} from "react-router-dom"

export default function LogOut(){
    const navigate=useNavigate();
    return (
        <div className="logout">
            <button onClick={()=>{navigate("/",{replace :true})}}>👤LogOut ➜]</button>
        </div>
    );
}