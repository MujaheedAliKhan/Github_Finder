import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchGithubUser, searchGithubUser } from "../api/github";
import UserCard from "./UserCard";
import SuggestionsDropDown from "./SuggestionsDropDown";
import RecentSearches from "./RecentSearches";
import { useDebounce } from "use-debounce";
const UserSearch = () => {

    const [username, setUsername] = useState('');
    const [submittedUsername, setSubmittedUsername] = useState('');
    const [recentUser, setRecentUser] = useState<string[]>( () => {
        const stored = localStorage.getItem('recentUser');
        return stored ? JSON.parse(stored) : []; 
    });
    const [debounceUsername] = useDebounce(username, 300);
    const [showSuggestions, setShowsuggestions] = useState(false);

    //Query To fetch the user
    const {data, isLoading, isError, error, refetch} = useQuery({
        queryKey: ['users', submittedUsername],
        queryFn: () => fetchGithubUser(submittedUsername),
        enabled: !!submittedUsername,
    }); 

    //Query to fetch the usersearch
     const {data:suggestions} = useQuery({ // renaming the variable
        queryKey: ['github-user-suggestions', debounceUsername],
        queryFn: () => searchGithubUser(debounceUsername),
        enabled: debounceUsername.length > 1,
    }); 

    const handlerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = username.trim();
        if(!trimmed) return;
        setSubmittedUsername(trimmed);
        setUsername('');
        
        setRecentUser((prev)=>{
            const updated = [trimmed, ...prev.filter((u) => u !== trimmed)];
            return updated.slice(0, 5);
        })
    }

    useEffect(() => {
        localStorage.setItem('recentUser', JSON.stringify(recentUser));
    },[recentUser])
    return ( 
    <>
        <form onSubmit={handlerSubmit} className="form" >

            <div className="dropper-wrapper">
                <input
                type="text"
                value={username}
                placeholder="Enter GitHub User..." 
                onChange={(e)=>  
                {
                    const val = e.target.value;
                    setUsername(val);
                    setShowsuggestions(val.trim().length > 1)
                }
                }
                />

                {showSuggestions && suggestions?.length && (
                    <SuggestionsDropDown suggestions={suggestions} show={showSuggestions}
                    onSelect={(selected) => {
                        setUsername(selected);
                                setShowsuggestions(false);
                                setUsername('');

                                if(submittedUsername !== selected){
                                    setSubmittedUsername(selected)
                                }else{
                                    refetch(); // it refetch the data
                                }

                                 setRecentUser((prev)=>{
                    const updated = [selected, ...prev.filter((u) => u !== selected)];
                    return updated.slice(0, 5);
        })
                    }}/>
                )}
            </div>

            <button
            className="w-full mt-4" 
            type="submit">Search</button>
        </form>
        {isLoading && <p className="status">Loading...</p>}
        {isError && <p className="status">{error.message}</p> }
        {data && <UserCard user={data}/>}

        {recentUser.length > 0 && (
            <RecentSearches users={recentUser} onSelect={(username)=>{
                setUsername(username);
                setSubmittedUsername(username);
            }}/>
        )}
    </> 
    );
}
 
export default UserSearch;