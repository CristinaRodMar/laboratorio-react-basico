import React from "react";
import { Link, useParams, useLocation } from "react-router-dom";

export const DetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();

    const searchParams = new URLSearchParams(location.search);
    const filter = searchParams.get("filter") || "";

    return (
        <>
            <div className="detail-container" >
                <h2>Detalles</h2>
                <h3>User ID: {id}</h3>
                <Link to={`/list?filter=${encodeURIComponent(filter)}`}> Volver a lista </Link>
            </div>
            
        </>
    );
};