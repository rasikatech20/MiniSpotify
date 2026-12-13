import {useState,useEffect} from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import "../style/Login.css";
import api from "../api.js"

export default function Login(){
    const [mode,setMode] =useState("");
    const [username,setUser] =useState("");
    const [password,setPass] =useState("");
    const [login,setLogin] =useState(false);
    const [msg,setMsg] =useState("");
    const [back,setBack] =useState(true);
    const navigate=useNavigate();
    async function verifyLogin(e){
        e.preventDefault();
        const credentials={
            "username":username,
            "password":password
        };
        try{
            const response= await api.post("/users/login",credentials)
            if(!response.data.userId){
                setLogin(false);
                setMsg(response.data.message);
            }
            else{
                setLogin(true);
                localStorage.setItem("token", response.data.token); //savign in local storage the token that we got from backend
                navigate(`/dashboard/${response.data.userId}`,{replace:true});
            }
        }
        catch(Error){
            setLogin(false);
            setMsg(Error.response.data.message);
        }
    }
    async function create(e){
        e.preventDefault();

        const newcredentials={
            "username":username,
            "password":password
        };
        try{
            const response=await api.post("/users/create-user",newcredentials)
            if(!response.data.userId){
                setMsg(response.data.message);
            }
            else{
                localStorage.setItem("token", response.data.token);
                navigate(`/dashboard/${response.data.userId}`,{replace:true});
            }
        }
        catch(Error){
            if(Error.response)
                setMsg(Error.response.data.message);
        }
    }
    return (
        <div>
            {mode==="" && back==true &&(
                <div className="initial">
                    <h1>Welcome to MiniSpotify!<img src="/MiniSpotifyLogo.png" alt="minispotify logo" className="minispotify-logo"></img></h1>
                    <h3>Choose how'd you like to continue</h3>
                    <div>
                        <button onClick={()=>{
                            setMode("new");
                            setBack(false);
                        }}>New User</button>
                        <button onClick={()=>{
                            setMode("existing");
                            setBack(false);
                        }}>Existing User</button>
                    </div>
                </div>)}
            
            {mode ==="existing" && back==false && (
                <div className="login">
                    <button type="button" className="back-btn" onClick={()=>{
                        setBack(true);
                        setMode("")}}>←</button>
                    <form onSubmit={verifyLogin}>
                        <h1>Welcome to MiniSpotify!</h1>
                        <h3>Login using your Credentials</h3>
                        <label >Enter Username:</label>
                        <input type="text" value={username} onChange={(e)=>setUser(e.target.value)} />
                        <label >Enter Password:</label>
                        <input type="text" value={password} onChange={(e)=>setPass(e.target.value)} />
                        <button type="submit">LOGIN</button>
                        {msg!="" && (
                            <div>
                                <p>{msg}</p>
                            </div>
                        )}
                    </form>
                </div>
            )}
            {mode=="new" && back==false && (
                <div className="new">
                    <button type="button" className="back-btn" onClick={()=>{
                        setBack(true);
                        setMode("");}}>←</button>
                    <form onSubmit={create}>
                        <h1>Welcome to MiniSpotify!</h1>
                        <h3>Create Account</h3>
                        <label >Enter Username:</label>
                        <input type="text" value={username} onChange={(e)=>setUser(e.target.value)} />
                        <label >Enter Password:</label>
                        <input type="text" value={password} onChange={(e)=>setPass(e.target.value)} />
                        <button type="submit">CREATE ACCOUNT</button>
                        {msg!="" && (
                            <div>
                                <p>{msg}</p>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </div>
        
    );
}