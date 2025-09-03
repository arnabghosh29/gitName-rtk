import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategory, fetchUser } from "../../Slice";

export default function Profile() {
    const [username, setUsername] = useState("");
    const [category, setCategory] = useState("repos");

    const dispatch = useDispatch();
    const { user, categoryData, loading, error } = useSelector((state) => state.github);

    // Fetch User
    useEffect(() => {
        if (username) {
            dispatch(fetchUser(username));
        }
    }, [username, dispatch]);

    // Fetch Category Data
    useEffect(() => {
        if (username) {
            dispatch(fetchCategory({ username, category }));
        }
    }, [username, category, dispatch]);

    return (
        <div >
            <input
                type="text"
                placeholder="Enter GitHub username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}

            />

            {loading && <p>Loading...</p>}
            {error && <p >{error}</p>}

            {user && (
                <div >
                    <img
                        src={user.avatar_url}
                        alt="avatar"

                    />
                    <h2 >{user.name}</h2>
                    <p>{user.bio}</p>
                    <p>Followers: {user.followers}</p>

                    {/* Category Buttons */}
                    <div>
                        <button
                            onClick={() => setCategory("repos")}

                        >
                            Repos
                        </button>
                        <button
                            onClick={() => setCategory("followers")}
                        >
                            Followers
                        </button>
                    </div>

                    {/* Show repos/followers */}
                    <ul >
                        {Array.isArray(categoryData) &&
                            categoryData.map((item) => (
                                <li key={item.id}>
                                    <a
                                        href={item.html_url || item.url}
                                        target="_blank"
                                        rel="noreferrer"

                                    >
                                        {item.login || item.name}
                                    </a>
                                </li>
                            ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

