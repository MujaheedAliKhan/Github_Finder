import { FaGithubAlt } from "react-icons/fa";
import type { GithubUser } from "../types";

const UserCard = ({user}: {user: GithubUser}) => {  //this is the way of using type with obj
    return ( 
        <>
            <div className="user-card">
                <img  className="avatar" src={user.avatar_url} alt={user.name}/>
                <h2>{user.name || user.login}</h2>
                <p className="bio">{user.bio}</p>
                <a 
                href={user.html_url}
                target="_blank"
                rel="noopener noreferer" 
                className="profile-btn">
                   <FaGithubAlt/> View GitHub Profile
                </a>
            </div>
        </>
     );
}
 
export default UserCard;