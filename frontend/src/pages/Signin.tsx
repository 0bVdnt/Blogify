import { Auth } from "../components/Auth"
import { Tagline } from "../components/Tagline"

export const Signin = () => {
    return <div>
        <div className="grid grid-cols-1 lg:grid-cols-2">
            <div>
                <Auth type="signin" />
            </div>
            <div className="hidden lg:block">
                <Tagline />
            </div>
        </div>
    </div>
}