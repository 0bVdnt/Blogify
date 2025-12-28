import { Link, useNavigate } from "react-router-dom"
import { useState } from 'react'
import { Textbox } from "./Textbox";
import type { SignupInput } from '@0bvdnt/blog-common'
import axios from 'axios';
import { BACKEND_URL } from '../../config'

type AuthProps = { type: "signin" | "signup" };
export const Auth = ({ type }: AuthProps) => {
    const [postInputs, setPostInputs] = useState<SignupInput>({
        name: "",
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    async function sendRequest() {
        try {
            const response = await axios.post(`${BACKEND_URL}/api/v1/user/${type === 'signin' ? 'signin' : 'signup'}`, postInputs);
            const jwt = response.data.jwt;
            console.log(response)
            localStorage.setItem("token", "Bearer " + jwt);
            navigate('/posts');
        }
        catch(e) {
            alert(`Error ${e}`)
        }
    }

    return <div className="h-screen flex justify-center flex-col">
        <div className="flex justify-center">
            <div>
                <div className="px-13">
                    <div className="text-4xl font-bold">
                        {type === "signin" ? "Log into an account" : "Create an account"}
                    </div>
                    <div className="text-slate-500 text-center">
                        {type === "signin" ? <NotSignIn /> : <NotSignUp />}
                    </div>
                </div>
                <div className="pt-8">
                    {type === "signup" ? <Textbox label="Name" placeholder="Your name here" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            name: e.target.value
                        }))
                    }} /> : null}
                    <Textbox label="E-mail" placeholder="user@email.com" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            email: e.target.value
                        }))
                    }} />
                    <Textbox label="Password" type={'password'} placeholder="*********" onChange={(e) => {
                        setPostInputs(c => ({
                            ...c,
                            password: e.target.value
                        }))
                    }} />
                    <button onClick={sendRequest} type='button' className="mt-8 w-full text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">{type === "signup" ? "Sign up" : "Sign in"}</button>
                </div>
            </div>
        </div>
    </div>
}

const NotSignIn = () => {
    return <>
        Don't have an account ?
        <Link className="pl-2 underline" to={"/signup"}>Sign up </Link>
    </>
}

const NotSignUp = () => {
    return <>
        Already have an account ?
        <Link className="pl-2 underline" to={"/signin"}>Sign in </Link>
    </>
}
