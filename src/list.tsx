import React from "react";
import { Link } from "react-router-dom";

    interface Member {
    id: string;
    login: string;
    avatar_url: string;
    }

    export const ListPage: React.FC = () => {
    const [members, setMembers] = React.useState<Member[]>([]);
    const [filter, setFilter] = React.useState("");

    React.useEffect(() => {
        fetch("https://api.github.com/orgs/lemoncode/members")
        .then((res) => res.json())
        .then((data) => setMembers(data));
    }, []); 
        
    const membersToShow = members.filter((member) =>
        member.login.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <>
            <input
            className="search-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Buscar miembro..."
        />

        <div className="list-user-list-container">
            <span className="list-header">Avatar</span>
            <span className="list-header">Id</span>
            <span className="list-header">Name</span>

            {membersToShow.map((member) => (
            <React.Fragment key={member.id}>
                <img src={member.avatar_url} alt={member.login} />
                <span>{member.id}</span>
                <Link to={`/detail/${member.login}`}>{member.login}</Link>
            </React.Fragment>
            ))}
        </div>
        </>
    );
};