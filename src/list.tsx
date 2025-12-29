    import React from "react";
    import { Link } from "react-router-dom";

    interface Member {
    id: string;
    login: string;
    avatar_url: string;
    }

    const ITEMS_PER_PAGE = 6;

    export const ListPage: React.FC = () => {
    const [members, setMembers] = React.useState<Member[]>([]);
    const [organization, setOrganization] = React.useState("lemoncode");
    const [inputOrg, setInputOrg] = React.useState("lemoncode");
    const [filter, setFilter] = React.useState("");
    const [currentPage, setCurrentPage] = React.useState(1);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        const fetchMembers = async () => {
        setLoading(true);
        setError(null);
        setMembers([]);

        try {
            const response = await fetch(
            `https://api.github.com/orgs/${organization}/members`
            );

            if (!response.ok) {
            if (response.status === 404) {
                setError(`La organización "${organization}" no existe o es privada.`);
            } else {
                setError(`Error ${response.status}: No se pudieron cargar los miembros.`);
            }
            setMembers([]);
            return;
            }

            const data = await response.json();
            setMembers(data);
        } catch (err) {
            setError("Error de red. Revisa tu conexión o intenta más tarde.");
            console.error(err);
        } finally {
            setLoading(false);
            setCurrentPage(1);
        }
        };

        fetchMembers();
    }, [organization]);

    const filteredMembers = React.useMemo(() => {
        return members.filter((member) =>
        member.login.toLowerCase().includes(filter.toLowerCase())
        );
    }, [members, filter]);

    const totalPages = Math.ceil(filteredMembers.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const membersToShow = filteredMembers.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSearchOrg = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = inputOrg.trim();
        if (trimmed && trimmed !== organization) {
        setOrganization(trimmed);
        setFilter("");
        }
    };

    return (
        <>
        <div className="org-search-container">
            <form onSubmit={handleSearchOrg} className="org-search-form">
            <input
                type="text"
                className="search-input org-search-input"
                value={inputOrg}
                onChange={(e) => setInputOrg(e.target.value)}
                placeholder="Nombre de la organización (ej: lemoncode)"
            />
            <button
                type="submit"
                className="btn-primary"
                disabled={loading || !inputOrg.trim()}
            >
                {loading ? "Buscando..." : "Buscar"}
            </button>
            </form>
        </div>

        <h1 className="org-title">
            Miembros de <strong>{organization}</strong>
        </h1>

        <input
            className="search-input"
            value={filter}
            onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
            }}
            placeholder="Filtrar por nombre de usuario..."
        />

        {loading && (
            <div className="status-message loading-message">
            Cargando miembros de {organization}...
            </div>
        )}

        {error && (
            <div className="status-message error-message">
            {error}
            </div>
        )}

        {!loading && !error && members.length === 0 && (
            <div className="status-message empty-message">
            No hay miembros públicos en esta organización.
            </div>
        )}
            {!loading && !error && members.length > 0 && (
                
            <>
            <div className="list-user-list-container">
                <span className="list-header">Avatar</span>
                <span className="list-header">Id</span>
                <span className="list-header">Nombre</span>

                {membersToShow.length === 0 ? (
                <div className="no-results-message">
                    No se encontraron miembros con el filtro aplicado.
                </div>
                ) : (
                membersToShow.map((member) => (
                    <React.Fragment key={member.id}>
                    <img src={member.avatar_url} alt={member.login} />
                    <span>{member.id}</span>
                    <Link to={`/detail/${member.login}`}>{member.login}</Link>
                    </React.Fragment>
                ))
                )}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                    Anterior
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button key={page} onClick={() => handlePageChange(page)} className={page === currentPage ? "active" : ""}>
                    {page}
                    </button>
                ))}

                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                    Siguiente
                </button>
                </div>
            )}

            {filteredMembers.length > 0 && (
                <p className="results-info"> Mostrando {startIndex + 1}–
                {Math.min(startIndex + ITEMS_PER_PAGE, filteredMembers.length)} de{" "}
                {filteredMembers.length} miembros
                </p>
            )}
            </>
        )}
        </>
    );
    };